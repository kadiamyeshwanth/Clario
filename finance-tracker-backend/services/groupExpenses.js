/**
 * services/groupExpenses.js — writing shared expenses, and "Split this".
 *
 * One path adds an expense to a group (routes/splits.js uses it for expenses
 * typed into a group, and "Split this" uses it for a payment the user already
 * has as a transaction — usually one read from a bank SMS).
 *
 * Counting rule for "Split this": the money left my account once, so the
 * transaction stays (same bank amount, same wallet effect) but its `amount`
 * becomes MY share. Every spending total, budget and report sums `amount`, so
 * my spending counts my share once; the others' shares become what the group
 * owes me (the expense's payer is me). Unsplitting, or deleting the group
 * expense, puts the full amount back.
 */
const mongoose = require('mongoose');
const SplitGroup = require('../models/SplitGroup');
const SplitExpense = require('../models/SplitExpense');
const Transaction = require('../models/Transaction');
const { computeShares } = require('./splits');
const { notify } = require('./notify');
const { formatMoney } = require('../utils/currencies');
const { HttpError } = require('../lib/http');

const round2 = (n) => Math.round(n * 100) / 100;

/** Notify the other registered members of something that changed their balance. */
const tellOthers = async (group, actorUserId, title, body) => {
  const others = group.members.filter((m) => m.userId && String(m.userId) !== String(actorUserId));
  await Promise.all(others.map((m) => notify(m.userId, { title, body, type: 'info', link: `/splits/${group._id}`, kind: 'split' })));
};

/** Loads a group the user belongs to. 404 for strangers, so ids can't be probed. */
const loadGroup = async (id, userId) => {
  if (!mongoose.isValidObjectId(id)) throw new HttpError(400, 'Invalid group id.');
  const group = await SplitGroup.findById(id);
  if (!group) throw new HttpError(404, 'Group not found.');
  const me = group.members.find((m) => m.userId && String(m.userId) === String(userId));
  if (!me) throw new HttpError(404, 'Group not found.');
  return { group, me };
};

/**
 * Adds one shared expense to `group` (already loaded and checked).
 * `b` = { description, amount, paidByMemberId, splitMethod, participants, category, date }.
 * `sourceTransactionId` links it to the payer's own transaction ("Split this").
 */
const addGroupExpense = async (group, actorUserId, b, { sourceTransactionId = null } = {}) => {
  if (group.archived) throw new HttpError(400, 'This group is archived.');
  const ids = new Set(group.members.map((m) => String(m._id)));
  if (!ids.has(String(b.paidByMemberId))) throw new HttpError(400, 'The payer is not in this group.');
  for (const p of b.participants) {
    if (!ids.has(String(typeof p === 'object' ? p.memberId : p))) throw new HttpError(400, 'Everyone in the split must be in the group.');
  }
  const shares = computeShares(b.amount, b.splitMethod, b.participants);
  let expense;
  try {
    expense = await SplitExpense.create({
      groupId: group._id, kind: 'expense', description: b.description, amount: b.amount,
      paidByMemberId: b.paidByMemberId, splitMethod: b.splitMethod, shares, category: b.category || 'Other',
      date: b.date ? new Date(b.date instanceof Date ? b.date : Date.parse(b.date)) : new Date(),
      createdBy: actorUserId, sourceTransactionId,
    });
  } catch (err) {
    if (err.code === 11000 && sourceTransactionId) throw new HttpError(409, 'This payment is already split.');
    throw err;
  }
  await SplitGroup.updateOne({ _id: group._id }, { $currentDate: { updatedAt: true } });
  const payer = group.members.id(b.paidByMemberId);
  await tellOthers(group, actorUserId, `New expense in ${group.name}`,
    `${payer?.name || 'Someone'} paid ${formatMoney(b.amount, group.currency)} for “${b.description}”.`);
  return expense;
};

/** The figures a split transaction had before it was split (for wallets and unsplitting). */
const unsplitFigures = (txn) => {
  const s = txn.split;
  if (!s) return { amount: txn.amount, originalAmount: txn.originalAmount };
  // `amount` may have been re-priced since (base currency changed), so scale it
  // rather than trusting a stored base figure; exact when currencies line up.
  const factor = s.share > 0 ? s.fullAmount / s.share : 1;
  const sameCurrency = txn.originalCurrency === s.currency;
  const untouched = !txn.originalCurrency && txn.amount === s.share;
  return {
    amount: untouched ? s.fullAmount : round2(txn.amount * factor),
    originalAmount: sameCurrency ? s.fullAmount : txn.originalAmount,
  };
};

/** Why a transaction can't be split, or null. */
const cannotSplit = (txn) => {
  if (txn.type !== 'expense') return 'Only spending can be split — credits and refunds can’t.';
  if (txn.isRecurring) return 'Recurring rules can’t be split; split one of the payments instead.';
  if (txn.source === 'split') return 'This is already your share of a group expense.';
  return null;
};

/**
 * "Split this": turns my transaction into a group expense that I paid.
 * body = { groupId, splitMethod?, participants?, description? }
 * With no participants, everyone in the group shares equally.
 */
const splitTransaction = async (user, txnId, body, { base } = {}) => {
  const userId = String(user.id || user._id);
  if (!mongoose.isValidObjectId(txnId)) throw new HttpError(400, 'Invalid transaction id.');
  const txn = await Transaction.findOne({ _id: txnId, userId });
  if (!txn) throw new HttpError(404, 'Transaction not found.');
  if (txn.split) throw new HttpError(409, 'This payment is already split.', { split: txn.split });
  const why = cannotSplit(txn);
  if (why) throw new HttpError(400, why);

  const { group, me } = await loadGroup(body.groupId, userId);
  // What the bank charged, in the currency it was charged in.
  const currency = (txn.originalCurrency || base || 'INR').toUpperCase();
  const fullAmount = txn.originalCurrency ? txn.originalAmount : txn.amount;
  if (group.currency !== currency) {
    throw new HttpError(400, `${group.name} keeps its accounts in ${group.currency}, but this payment was in ${currency}. Pick a ${currency} group.`);
  }

  const splitMethod = body.splitMethod || 'equal';
  const participants = Array.isArray(body.participants) && body.participants.length
    ? body.participants
    : group.members.map((m) => String(m._id));
  const included = participants.some((p) => String(typeof p === 'object' ? p.memberId : p) === String(me._id));
  // My transaction becomes my share, so I have to have one. Paying only for
  // others is still possible from the group itself.
  const shares = computeShares(fullAmount, splitMethod, participants);
  const mine = shares.find((s) => String(s.memberId) === String(me._id));
  if (!included || !mine) throw new HttpError(400, 'Include yourself with a share. To record a payment only for others, add it in the group.');
  if (shares.length < 2) throw new HttpError(400, 'Choose at least one other person to split with.');

  const expense = await addGroupExpense(group, userId, {
    description: (body.description || txn.merchant || txn.description || txn.category).slice(0, 120),
    amount: fullAmount, paidByMemberId: String(me._id), splitMethod, participants,
    category: txn.category, date: txn.date,
  }, { sourceTransactionId: txn._id });

  // My spending becomes my share. Wallet effect stays: the full amount did leave.
  const update = {
    amount: txn.originalCurrency ? round2(txn.amount * (mine.amount / fullAmount)) : mine.amount,
    split: { groupId: group._id, expenseId: expense._id, currency, fullAmount, share: mine.amount },
  };
  if (txn.originalCurrency) update.originalAmount = mine.amount;
  const saved = await Transaction.findOneAndUpdate({ _id: txn._id, userId, split: null }, { $set: update }, { new: true });
  if (!saved) {
    // Someone split it at the same moment: undo ours.
    await SplitExpense.deleteOne({ _id: expense._id });
    throw new HttpError(409, 'This payment is already split.');
  }
  return { transaction: saved, expense, group };
};

/** Restores a split transaction to its full amount and forgets the link. */
const restoreTransaction = async (txnId) => {
  const txn = await Transaction.findById(txnId);
  if (!txn || !txn.split) return null;
  const figures = unsplitFigures(txn);
  txn.amount = figures.amount;
  txn.originalAmount = figures.originalAmount;
  txn.split = null;
  await txn.save();
  return txn;
};

/** Removes the group expense behind a split transaction and puts my full spend back. */
const unsplitTransaction = async (user, txnId, { reason = 'removed' } = {}) => {
  const userId = String(user.id || user._id);
  if (!mongoose.isValidObjectId(txnId)) throw new HttpError(400, 'Invalid transaction id.');
  const txn = await Transaction.findOne({ _id: txnId, userId });
  if (!txn) throw new HttpError(404, 'Transaction not found.');
  if (!txn.split) throw new HttpError(400, 'This payment isn’t split.');
  await removeLinkedExpense(txn, userId, reason);
  return restoreTransaction(txn._id);
};

/** Deletes the group expense linked to `txn` (if it still exists) and tells the group. */
const removeLinkedExpense = async (txn, actorUserId, reason) => {
  if (!txn.split) return;
  const expense = await SplitExpense.findOneAndDelete({ _id: txn.split.expenseId, sourceTransactionId: txn._id });
  if (!expense) return;
  const group = await SplitGroup.findById(expense.groupId);
  if (group) {
    await tellOthers(group, actorUserId, `Expense ${reason} in ${group.name}`,
      `“${expense.description}” (${formatMoney(expense.amount, group.currency)}) was ${reason}.`);
  }
};

/** A group expense was deleted from the group: give its source transaction its full amount back. */
const onGroupExpenseDeleted = async (expense) => {
  if (expense.sourceTransactionId) await restoreTransaction(expense.sourceTransactionId);
};

/** What the client shows for a split transaction: group, everyone's share, what's owed to me. */
const describeSplit = async (txn) => {
  if (!txn.split) return null;
  const [group, expense] = await Promise.all([
    SplitGroup.findById(txn.split.groupId).select('name currency members').lean(),
    SplitExpense.findById(txn.split.expenseId).lean(),
  ]);
  if (!group || !expense) return { ...txn.split, missing: true };
  const name = new Map(group.members.map((m) => [String(m._id), m]));
  const people = expense.shares.map((s) => ({
    memberId: String(s.memberId), name: name.get(String(s.memberId))?.name || 'Former member',
    isGuest: !name.get(String(s.memberId))?.userId, amount: s.amount,
    isMe: String(s.memberId) === String(expense.paidByMemberId),
  }));
  return {
    groupId: String(group._id), groupName: group.name, currency: txn.split.currency, expenseId: String(expense._id),
    fullAmount: txn.split.fullAmount, myShare: txn.split.share,
    owedToMe: round2(txn.split.fullAmount - txn.split.share), splitMethod: expense.splitMethod, people,
  };
};

module.exports = {
  tellOthers, loadGroup, addGroupExpense, splitTransaction, unsplitTransaction, removeLinkedExpense,
  onGroupExpenseDeleted, restoreTransaction, unsplitFigures, describeSplit, cannotSplit,
};
