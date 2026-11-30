/**
 * "Split this": sharing an SMS-imported payment with a group.
 * Real app + in-memory MongoDB. Run: npm test
 *
 * The rule under test: money left my account once, so my spending counts only
 * my share, and the rest is owed to me in the group — never both.
 */
const { test, before, after, describe } = require('node:test');
const assert = require('node:assert/strict');
const { setup, teardown, newUser, request } = require('./helpers');

before(setup, { timeout: 120000 });
after(teardown);

let n = 0;
/** Imports one debit SMS for `u` and returns the created transaction (as GET /:id shows it). */
const smsDebit = async (u, amount, { from = 'VM-HDFCBK', merchant = 'swiggy', at = Date.now() } = {}) => {
  const { token } = (await u.api.get('/api/sms/setup')).body;
  n += 1;
  const res = await request().post(`/api/sms/webhook/${token}`).send({
    from, timestamp: at,
    message: `Rs.${amount}.00 debited from a/c XX1234 on 29-11-26 to VPA ${merchant}@icici. UPI Ref 9${String(n).padStart(11, '0')}`,
  });
  assert.equal(res.status, 201, JSON.stringify(res.body));
  return (await u.api.get(`/api/transactions/${res.body.transactionId}`)).body;
};

const spent = async (u) => (await u.api.get('/api/transactions/summary')).body.expenses;

/** A group of me + one registered friend + one guest (no account). */
const flat = async (owner, { currency } = {}) => {
  const friend = await newUser();
  const g = (await owner.api.post('/api/splits/groups', {
    name: 'Flat 4B', ...(currency && { currency }),
    members: [{ name: 'Ana', email: friend.user.email }, { name: 'Ben (guest)' }],
  })).body;
  const d = (await owner.api.get(`/api/splits/groups/${g.id}`)).body;
  await friend.api.post('/api/splits/groups/join', { code: d.inviteCode }).expect(200);
  const [me, ana, ben] = d.members;
  return { id: String(g.id), me, ana, ben, friend };
};

const groupDetail = (u, id) => u.api.get(`/api/splits/groups/${id}`).then((r) => r.body);

describe('split this', () => {
  test('equal split: my spending becomes my share, the rest is owed to me', async () => {
    const u = await newUser({ currency: 'INR' });
    const g = await flat(u);
    const txn = await smsDebit(u, 600);
    assert.equal(txn.splittable, true);
    assert.equal(await spent(u), 600);

    const res = await u.api.post(`/api/transactions/${txn._id}/split`, { groupId: g.id });
    assert.equal(res.status, 201, JSON.stringify(res.body));
    assert.equal(res.body.transaction.amount, 200);
    assert.equal(res.body.splitInfo.groupName, 'Flat 4B');
    assert.equal(res.body.splitInfo.fullAmount, 600);
    assert.equal(res.body.splitInfo.owedToMe, 400);
    assert.equal(res.body.splitInfo.people.find((p) => p.name === 'Ben (guest)').isGuest, true);

    // Counted once: my spending is 200, not 600 and not 600 + 200.
    assert.equal(await spent(u), 200);
    const summary = (await u.api.get('/api/transactions/summary')).body;
    assert.equal(summary.expenseCount, 1, 'no extra personal row is created');

    // The group sees one 600 expense paid by me; Ana and the guest owe 200 each.
    const d = await groupDetail(u, g.id);
    assert.equal(d.expenses.length, 1);
    assert.equal(d.expenses[0].amount, 600);
    assert.equal(String(d.expenses[0].sourceTransactionId), String(txn._id));
    const bal = Object.fromEntries(d.balances.map((b) => [b.name, b.net]));
    assert.deepEqual(bal, { [g.me.name]: 400, Ana: -200, 'Ben (guest)': -200 });

    // The friend's own spending is untouched (they owe; they paid nothing yet).
    assert.equal(await spent(g.friend), 0);
  });

  test('custom shares, and uneven paise still add up exactly', async () => {
    const u = await newUser({ currency: 'INR' });
    const g = await flat(u);
    const txn = await smsDebit(u, 1000);
    const res = await u.api.post(`/api/transactions/${txn._id}/split`, {
      groupId: g.id, splitMethod: 'exact',
      participants: [{ memberId: g.me.id, value: 500 }, { memberId: g.ana.id, value: 300 }, { memberId: g.ben.id, value: 200 }],
    });
    assert.equal(res.status, 201, JSON.stringify(res.body));
    assert.equal(res.body.transaction.amount, 500);
    assert.equal(await spent(u), 500);

    const odd = await smsDebit(u, 100, { merchant: 'zomato' });
    const r2 = await u.api.post(`/api/transactions/${odd._id}/split`, { groupId: g.id, participants: [g.me.id, g.ana.id, g.ben.id] });
    assert.equal(r2.status, 201, JSON.stringify(r2.body));
    const sum = r2.body.splitInfo.people.reduce((s, p) => s + p.amount, 0);
    assert.equal(Math.round(sum * 100), 10000);
    assert.equal(r2.body.transaction.amount, r2.body.splitInfo.myShare);
  });

  test('a split happens once, and needs me plus someone else in it', async () => {
    const u = await newUser({ currency: 'INR' });
    const g = await flat(u);
    const txn = await smsDebit(u, 300);
    assert.equal((await u.api.post(`/api/transactions/${txn._id}/split`, { groupId: g.id, participants: [g.ana.id, g.ben.id] })).status, 400);
    assert.equal((await u.api.post(`/api/transactions/${txn._id}/split`, { groupId: g.id, participants: [g.me.id] })).status, 400);

    await u.api.post(`/api/transactions/${txn._id}/split`, { groupId: g.id }).expect(201);
    const again = await u.api.post(`/api/transactions/${txn._id}/split`, { groupId: g.id });
    assert.equal(again.status, 409);
    assert.equal((await groupDetail(u, g.id)).expenses.length, 1);

    // Two taps at once still make one group expense.
    const t2 = await smsDebit(u, 90, { merchant: 'chai' });
    const both = await Promise.all([1, 2].map(() => u.api.post(`/api/transactions/${t2._id}/split`, { groupId: g.id })));
    assert.deepEqual(both.map((r) => r.status).sort(), [201, 409]);
    assert.equal((await groupDetail(u, g.id)).expenses.length, 2);

    const detail = (await u.api.get(`/api/transactions/${txn._id}`)).body;
    assert.equal(detail.splittable, false);
    assert.equal(detail.splitInfo.groupName, 'Flat 4B');
  });

  test('credits/refunds cannot be split; other people’s groups and transactions are off limits', async () => {
    const u = await newUser({ currency: 'INR' });
    const g = await flat(u);
    const { token } = (await u.api.get('/api/sms/setup')).body;
    const credit = await request().post(`/api/sms/webhook/${token}`).send({
      from: 'VM-HDFCBK', message: 'Rs.250.00 credited to a/c XX1234 on 29-11-26 by VPA ana@okaxis. UPI Ref 111122223333' });
    assert.equal(credit.status, 201, JSON.stringify(credit.body));
    const c = (await u.api.get(`/api/transactions/${credit.body.transactionId}`)).body;
    assert.equal(c.type, 'income');
    assert.equal(c.splittable, false);
    assert.equal((await u.api.post(`/api/transactions/${c._id}/split`, { groupId: g.id })).status, 400);

    const stranger = await newUser();
    const theirs = (await stranger.api.post('/api/splits/groups', { name: 'Not yours', members: [{ name: 'X' }] })).body;
    const txn = await smsDebit(u, 400);
    assert.equal((await u.api.post(`/api/transactions/${txn._id}/split`, { groupId: theirs.id })).status, 404);
    assert.equal((await stranger.api.post(`/api/transactions/${txn._id}/split`, { groupId: theirs.id })).status, 404);
  });

  test('currency: an INR payment only goes into an INR group', async () => {
    const u = await newUser({ currency: 'INR' });
    const g = await flat(u, { currency: 'USD' });
    const txn = await smsDebit(u, 600);
    const res = await u.api.post(`/api/transactions/${txn._id}/split`, { groupId: g.id });
    assert.equal(res.status, 400);
    assert.match(res.body.error, /USD/);
    assert.equal(await spent(u), 600);
  });

  test('non-INR user: the INR bank amount is what gets split; base-currency spend scales with it', async () => {
    const u = await newUser({ currency: 'USD' });
    const g = await flat(u, { currency: 'INR' });
    const txn = await smsDebit(u, 900);
    assert.equal(txn.originalCurrency, 'INR');
    const full = txn.amount;
    const res = await u.api.post(`/api/transactions/${txn._id}/split`, { groupId: g.id });
    assert.equal(res.status, 201, JSON.stringify(res.body));
    assert.equal(res.body.transaction.originalAmount, 300);
    assert.ok(Math.abs(res.body.transaction.amount - full / 3) < 0.011);
    assert.equal((await groupDetail(u, g.id)).expenses[0].amount, 900);

    await u.api.del(`/api/transactions/${txn._id}/split`).expect(200);
    const back = (await u.api.get(`/api/transactions/${txn._id}`)).body;
    assert.equal(back.originalAmount, 900);
    assert.ok(Math.abs(back.amount - full) < 0.011);
  });

  test('editing: notes and category can change; the bank amount cannot while split', async () => {
    const u = await newUser({ currency: 'INR' });
    const g = await flat(u);
    const txn = await smsDebit(u, 600);
    await u.api.post(`/api/transactions/${txn._id}/split`, { groupId: g.id }).expect(201);

    // Clients re-send the whole form: unchanged figures are accepted.
    await u.api.patch(`/api/transactions/${txn._id}`, { amount: 200, category: 'Food & Dining', notes: 'Friday dinner' }).expect(200);
    assert.equal((await u.api.patch(`/api/transactions/${txn._id}`, { amount: 750 })).status, 409);
    assert.equal((await u.api.patch(`/api/transactions/${txn._id}`, { type: 'income' })).status, 409);
    const t = (await u.api.get(`/api/transactions/${txn._id}`)).body;
    assert.equal(t.amount, 200);
    assert.equal(t.notes, 'Friday dinner');
  });

  test('a wallet still moves by the full amount the bank charged', async () => {
    const u = await newUser({ currency: 'INR' });
    const g = await flat(u);
    const w = (await u.api.post('/api/wallets', { name: 'HDFC', balance: 5000 })).body;
    const txn = await smsDebit(u, 600);
    await u.api.post(`/api/transactions/${txn._id}/split`, { groupId: g.id }).expect(201);
    await u.api.patch(`/api/transactions/${txn._id}`, { walletId: w.id }).expect(200);
    assert.equal((await u.api.get('/api/wallets')).body.data[0].balance, 4400);
    await u.api.del(`/api/transactions/${txn._id}`).expect(200);
    assert.equal((await u.api.get('/api/wallets')).body.data[0].balance, 5000);
  });

  test('deleting the transaction removes its group expense; deleting the group expense restores my spend', async () => {
    const u = await newUser({ currency: 'INR' });
    const g = await flat(u);
    const a = await smsDebit(u, 600);
    const b = await smsDebit(u, 300, { merchant: 'blinkit' });
    await u.api.post(`/api/transactions/${a._id}/split`, { groupId: g.id }).expect(201);
    await u.api.post(`/api/transactions/${b._id}/split`, { groupId: g.id }).expect(201);
    assert.equal(await spent(u), 300);

    await u.api.del(`/api/transactions/${a._id}`).expect(200);
    let d = await groupDetail(u, g.id);
    assert.equal(d.expenses.length, 1);
    assert.equal(d.balances.find((x) => x.name === 'Ana').net, -100);

    // Removing it on the group side gives me back the whole 300 as my spending.
    await u.api.del(`/api/splits/groups/${g.id}/expenses/${d.expenses[0].id}`).expect(200);
    const restored = (await u.api.get(`/api/transactions/${b._id}`)).body;
    assert.equal(restored.amount, 300);
    assert.equal(restored.split, null);
    assert.equal(restored.splittable, true);
    assert.equal(await spent(u), 300);
    d = await groupDetail(u, g.id);
    assert.ok(d.balances.every((x) => x.net === 0));
  });

  test('unsplit puts everything back; bulk delete cleans up the group too', async () => {
    const u = await newUser({ currency: 'INR' });
    const g = await flat(u);
    const txn = await smsDebit(u, 450);
    await u.api.post(`/api/transactions/${txn._id}/split`, { groupId: g.id }).expect(201);
    const un = await u.api.del(`/api/transactions/${txn._id}/split`);
    assert.equal(un.status, 200);
    assert.equal(un.body.transaction.amount, 450);
    assert.equal((await groupDetail(u, g.id)).expenses.length, 0);
    assert.equal((await u.api.del(`/api/transactions/${txn._id}/split`)).status, 400);

    await u.api.post(`/api/transactions/${txn._id}/split`, { groupId: g.id }).expect(201);
    await u.api.post('/api/transactions/bulk-delete', { ids: [txn._id] }).expect(200);
    assert.equal((await groupDetail(u, g.id)).expenses.length, 0);
  });

  test('a second SMS for the same payment is still a duplicate after splitting', async () => {
    const u = await newUser({ currency: 'INR' });
    const g = await flat(u);
    const at = Date.now() - 60e3;
    const txn = await smsDebit(u, 600, { at });
    await u.api.post(`/api/transactions/${txn._id}/split`, { groupId: g.id }).expect(201);
    const { token } = (await u.api.get('/api/sms/setup')).body;
    const upiApp = await request().post(`/api/sms/webhook/${token}`).send({
      from: 'AD-PHONEPE', timestamp: at + 60e3, message: 'Paid Rs.600 to swiggy from A/c XX1234. UPI Ref No 431012345678' });
    assert.equal(upiApp.body.status, 'duplicate');
    assert.equal(await spent(u), 200);
  });

  test('the groups list says which group I used last, so it can be suggested first', async () => {
    const u = await newUser({ currency: 'INR' });
    const g1 = await flat(u);
    const g2 = await flat(u);
    const txn = await smsDebit(u, 120);
    await u.api.post(`/api/transactions/${txn._id}/split`, { groupId: g1.id }).expect(201);
    const groups = (await u.api.get('/api/splits/groups')).body;
    const byId = Object.fromEntries(groups.map((x) => [String(x.id), x]));
    assert.ok(byId[g1.id].lastUsedAt);
    assert.equal(byId[g2.id].lastUsedAt, null);
    assert.equal(byId[g1.id].guestCount, 1);
  });
});
