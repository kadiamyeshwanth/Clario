/**
 * SplitThisPanel — "Split this" for one transaction (usually a bank-SMS import).
 *
 * Not split yet: pick a group (the one used most recently comes first), split
 * equally or adjust, and the payment becomes a group expense paid by me. My
 * spending then counts only my share; the rest is owed to me in the group.
 * Already split: shows who it's shared with, a link to the group, and Unsplit.
 *
 * Built from the split form's own primitives (pg-form, a11y-seg, n-input, n-btn).
 */
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { X, UsersThree, ArrowRight } from '@phosphor-icons/react';
import {
  fetchGroups, fetchGroup, splitTransaction, unsplitTransaction, fetchTransactionSplit, rankGroupsForSplit,
} from '../../api/splits';
import { currencyCode, moneyIn } from '../../lib/money';
import { t as tr } from '../../lib/i18n';

const METHODS = [['equal', 'Equally'], ['exact', 'Exact amounts'], ['percent', 'Percentages'], ['shares', 'Shares']];
const errMsg = (e, fallback) => e?.response?.data?.error || e?.message || fallback;

/** Equal split preview in paise, leftover paise to the first people (the server decides the final figures). */
const equalShares = (amount, n) => {
  const total = Math.round(amount * 100);
  if (!n) return [];
  const base = Math.floor(total / n);
  return Array.from({ length: n }, (_, i) => (base + (i < total - base * n ? 1 : 0)) / 100);
};

const SplitDetails = ({ info, onUnsplit, unsplitting }) => (
  <div>
    <p style={{ fontSize: '13px', color: 'var(--text-2)', marginBottom: '12px' }}>
      Split in <b style={{ color: 'var(--text)' }}>{info.groupName}</b> · {moneyIn(info.fullAmount, info.currency)} paid by you.
      Your share <b style={{ color: 'var(--text)' }}>{moneyIn(info.myShare, info.currency)}</b> counts as your spending;
      the other <span style={{ color: 'var(--green)', fontWeight: 600 }}>{moneyIn(info.owedToMe, info.currency)}</span> is owed to you.
    </p>
    <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '14px' }}>
      {(info.people || []).map((p) => (
        <div key={p.memberId} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border)', fontSize: '13px' }}>
          <span style={{ color: 'var(--text)' }}>{p.isMe ? 'You' : p.name}{p.isGuest && !p.isMe ? <span style={{ color: 'var(--text-3)' }}> · guest</span> : null}</span>
          <span style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--text-2)' }}>{moneyIn(p.amount, info.currency)}</span>
        </div>
      ))}
    </div>
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <Link to={`/splits/${info.groupId}`} className="n-btn n-btn-default n-btn-sm"><UsersThree size={13} /> Open group <ArrowRight size={12} /></Link>
      <button type="button" className="n-btn n-btn-danger-ghost n-btn-sm" disabled={unsplitting}
        onClick={() => { if (confirm(`Remove this from ${info.groupName}? The others will no longer owe you for it, and the full ${moneyIn(info.fullAmount, info.currency)} counts as your spending again.`)) onUnsplit(); }}>
        {unsplitting ? 'Removing…' : 'Unsplit'}
      </button>
    </div>
  </div>
);

const SplitThisPanel = ({ transaction, onClose, onChanged }) => {
  const qc = useQueryClient();
  const id = transaction.id || transaction._id;
  const currency = transaction.originalCurrency || currencyCode();
  const fullAmount = transaction.originalCurrency ? transaction.originalAmount : transaction.amount;

  const txQ = useQuery({ queryKey: ['transactionSplit', id], queryFn: () => fetchTransactionSplit(id), enabled: !!transaction.split });
  const groupsQ = useQuery({ queryKey: ['splitGroups'], queryFn: fetchGroups, enabled: !transaction.split });
  const groups = useMemo(() => rankGroupsForSplit(groupsQ.data || []), [groupsQ.data]);
  const usable = groups.filter((g) => g.currency === currency);

  const [groupId, setGroupId] = useState('');
  useEffect(() => { if (!groupId && usable[0]) setGroupId(String(usable[0].id)); }, [groupId, usable]);
  const groupQ = useQuery({ queryKey: ['splitGroup', groupId], queryFn: () => fetchGroup(groupId), enabled: !!groupId });
  const group = groupQ.data;

  const [method, setMethod] = useState('equal');
  const [included, setIncluded] = useState([]);
  const [values, setValues] = useState({});
  // Everyone in the group by default — the usual case is "split this dinner with the flat".
  useEffect(() => { if (group) { setIncluded(group.members.map((m) => String(m.id))); setValues({}); } }, [group]);

  const done = (msg) => {
    qc.invalidateQueries({ queryKey: ['transactions-paged'] });
    qc.invalidateQueries({ queryKey: ['transactions'] });
    qc.invalidateQueries({ queryKey: ['splitGroups'] });
    qc.invalidateQueries({ queryKey: ['transactionSplit', id] });
    if (groupId) qc.invalidateQueries({ queryKey: ['splitGroup', groupId] });
    toast.success(msg);
    onChanged?.();
  };
  const splitMut = useMutation({ mutationFn: splitTransaction, onSuccess: (r) => done(r.message || 'Split added'), onError: (e) => toast.error(errMsg(e, 'Could not split this')) });
  const unsplitMut = useMutation({ mutationFn: unsplitTransaction, onSuccess: (r) => done(r.message || 'Removed from the group'), onError: (e) => toast.error(errMsg(e, 'Could not unsplit')) });

  const me = group?.me ? String(group.me) : null;
  const toggle = (mid) => setIncluded((s) => (s.includes(mid) ? s.filter((x) => x !== mid) : [...s, mid]));
  const sumValues = included.reduce((s, mid) => s + (Number(values[mid]) || 0), 0);

  // What I'd keep as my spending, and what the others would owe me.
  const myShare = (() => {
    if (!me || !included.includes(me)) return 0;
    if (method === 'equal') return equalShares(fullAmount, included.length)[included.indexOf(me)] || 0;
    const v = Number(values[me]) || 0;
    if (method === 'exact') return v;
    if (method === 'percent') return Math.round(fullAmount * v) / 100;
    return sumValues > 0 ? Math.round((fullAmount * v * 100) / sumValues) / 100 : 0;
  })();
  const hint = method === 'exact' ? `${moneyIn(sumValues, currency)} of ${moneyIn(fullAmount, currency)}`
    : method === 'percent' ? `${sumValues}% of 100%` : null;

  const submit = (e) => {
    e.preventDefault();
    if (!group) return;
    if (!me || !included.includes(me)) { toast.error('Include yourself — your share stays as your spending.'); return; }
    if (included.length < 2) { toast.error('Choose at least one other person.'); return; }
    splitMut.mutate({
      transactionId: id, groupId, splitMethod: method,
      participants: method === 'equal' ? included : included.map((mid) => ({ memberId: mid, value: Number(values[mid]) || 0 })),
    });
  };

  const title = transaction.merchant || transaction.description || transaction.category;

  return (
    <div className="pg-form">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <span style={{ fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '7px' }}>
          <UsersThree size={15} style={{ color: 'var(--text-3)' }} />
          {transaction.split ? 'Split' : 'Split this'} · {title} · {moneyIn(transaction.split ? transaction.split.fullAmount : fullAmount, transaction.split ? transaction.split.currency : currency)}
        </span>
        <button onClick={onClose} className="n-btn n-btn-ghost n-btn-sm" style={{ padding: '3px' }} aria-label="Close"><X size={14} /></button>
      </div>

      {transaction.split ? (
        txQ.isLoading ? <div className="n-skeleton" style={{ height: '80px' }} />
          : txQ.data?.splitInfo && !txQ.data.splitInfo.missing
            ? <SplitDetails info={txQ.data.splitInfo} unsplitting={unsplitMut.isPending} onUnsplit={() => unsplitMut.mutate(id)} />
            : <p style={{ fontSize: '13px', color: 'var(--text-3)' }}>This payment is split, but the group can’t be shown right now.</p>
      ) : groupsQ.isLoading ? (
        <div className="n-skeleton" style={{ height: '80px' }} />
      ) : usable.length === 0 ? (
        <div style={{ fontSize: '13px', color: 'var(--text-2)' }}>
          <p style={{ marginBottom: '10px' }}>
            {groups.length ? `None of your groups use ${currency}, the currency this was paid in.` : 'You’re not in any groups yet.'}
            {' '}Create one for your flat, hostel room or trip — friends without Clario can be added by name.
          </p>
          <Link to="/splits" className="n-btn n-btn-primary n-btn-sm"><UsersThree size={13} /> {tr('New group')}</Link>
        </div>
      ) : (
        <form onSubmit={submit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px,1fr))', gap: '12px', marginBottom: '14px' }}>
            <div>
              <label className="n-label">Group</label>
              <select className="n-input" value={groupId} onChange={(e) => setGroupId(e.target.value)}>
                {groups.map((g) => (
                  <option key={g.id} value={String(g.id)} disabled={g.currency !== currency}>
                    {g.name}{g.currency !== currency ? ` (${g.currency})` : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {groupQ.isLoading || !group ? <div className="n-skeleton" style={{ height: '60px', marginBottom: '12px' }} /> : (
            <>
              <label className="n-label">Split</label>
              <div className="a11y-seg" style={{ marginBottom: '12px', display: 'inline-flex' }}>
                {METHODS.map(([v, l]) => <button key={v} type="button" aria-pressed={method === v} className={method === v ? 'is-on' : ''} onClick={() => setMethod(v)}>{l}</button>)}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '12px' }}>
                {group.members.map((m) => {
                  const mid = String(m.id);
                  return (
                    <div key={mid} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <input type="checkbox" id={`st-${mid}`} checked={included.includes(mid)} onChange={() => toggle(mid)} />
                      <label htmlFor={`st-${mid}`} style={{ flex: 1, fontSize: '13px', color: 'var(--text)' }}>
                        {m.isMe ? `${m.name} (you)` : m.name}{!m.isUser && <span style={{ color: 'var(--text-3)' }}> · guest</span>}
                      </label>
                      {method !== 'equal' && included.includes(mid) && (
                        <input className="n-input" type="number" min="0" step="0.01" style={{ width: '120px' }}
                          placeholder={method === 'exact' ? currency : method === 'percent' ? '%' : 'shares'}
                          value={values[mid] ?? ''} onChange={(e) => setValues({ ...values, [mid]: e.target.value })} />
                      )}
                    </div>
                  );
                })}
                {hint && <span style={{ fontSize: '12px', color: 'var(--text-3)' }}>{hint}</span>}
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-3)', marginBottom: '14px' }}>
                Your spending becomes your share, <b style={{ color: 'var(--text)' }}>{moneyIn(myShare, currency)}</b>;
                the other <b style={{ color: 'var(--green)' }}>{moneyIn(Math.max(0, fullAmount - myShare), currency)}</b> is owed to you in {group.name}.
              </p>
            </>
          )}
          <div style={{ display: 'flex', gap: '8px' }}>
            <button type="submit" disabled={splitMut.isPending || !group} className="n-btn n-btn-primary n-btn-sm">{splitMut.isPending ? 'Splitting…' : 'Split'}</button>
            <button type="button" onClick={onClose} className="n-btn n-btn-default n-btn-sm">{tr('Cancel')}</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default SplitThisPanel;
