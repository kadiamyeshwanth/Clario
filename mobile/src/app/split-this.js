/**
 * Split this (?id=<transaction>) — share a payment (usually a bank-SMS import)
 * with one of my groups. The group I used most recently is picked first and
 * everyone shares equally; shares can be adjusted. My spending then counts only
 * my share and the rest is owed to me in the group (the server enforces this).
 */
import React, { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams, Stack } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { api } from '../lib/api';
import { currencyCode, money } from '../lib/money';
import { useTheme } from '../theme';
import { Screen, Card, Text, Field, Segmented, Button, Loading, ErrorNote, Empty } from '../components/ui';

/** Groups I can split into, most recently used first. */
const rank = (groups = []) => groups.filter((g) => !g.archived).sort((a, b) =>
  (Date.parse(b.lastUsedAt || 0) || 0) - (Date.parse(a.lastUsedAt || 0) || 0)
  || (Date.parse(b.updatedAt || 0) || 0) - (Date.parse(a.updatedAt || 0) || 0));

/** Equal-split preview in paise; the server decides the final figures. */
const equalShares = (amount, n) => {
  const total = Math.round(amount * 100);
  if (!n) return [];
  const base = Math.floor(total / n);
  return Array.from({ length: n }, (_, i) => (base + (i < total - base * n ? 1 : 0)) / 100);
};

export default function SplitThis() {
  const t = useTheme();
  const qc = useQueryClient();
  const { id } = useLocalSearchParams();
  const tx = useQuery({ queryKey: ['transaction', id], queryFn: () => api.get(`/transactions/${id}`) });
  const groupsQ = useQuery({ queryKey: ['splitGroups'], queryFn: () => api.get('/splits/groups') });

  const currency = tx.data ? (tx.data.originalCurrency || currencyCode()) : currencyCode();
  const full = tx.data ? (tx.data.originalCurrency ? tx.data.originalAmount : tx.data.amount) : 0;
  const groups = useMemo(() => rank(groupsQ.data || []).filter((g) => g.currency === currency), [groupsQ.data, currency]);

  const [groupId, setGroupId] = useState(null);
  useEffect(() => { if (!groupId && groups[0]) setGroupId(String(groups[0].id)); }, [groups, groupId]);
  const groupQ = useQuery({ queryKey: ['splitGroup', groupId], queryFn: () => api.get(`/splits/groups/${groupId}`), enabled: !!groupId });
  const g = groupQ.data;

  const [method, setMethod] = useState('equal');
  const [included, setIncluded] = useState([]);
  const [values, setValues] = useState({});
  const [error, setError] = useState('');
  useEffect(() => { if (g) { setIncluded(g.members.map((m) => String(m.id))); setValues({}); } }, [g]);

  const split = useMutation({
    mutationFn: (b) => api.post(`/transactions/${id}/split`, b),
    onSuccess: () => {
      ['transactions', 'overview', 'budgets', 'splitGroups'].forEach((k) => qc.invalidateQueries({ queryKey: [k] }));
      qc.invalidateQueries({ queryKey: ['transaction', id] });
      qc.invalidateQueries({ queryKey: ['splitGroup', groupId] });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      router.back();
    },
    onError: (e) => setError(e.message),
  });

  if (tx.isLoading || groupsQ.isLoading) return <Screen edges={[]}><Loading /></Screen>;
  if (tx.isError) return <Screen edges={[]}><ErrorNote error={tx.error} onRetry={tx.refetch} /></Screen>;
  if (groupsQ.isError && !groupsQ.data) return <Screen edges={[]}><ErrorNote error={groupsQ.error} onRetry={groupsQ.refetch} /></Screen>;

  const fmt = (n) => money(n, { code: currency, decimals: 2 });
  const title = tx.data.merchant || tx.data.description || tx.data.category;

  if (tx.data.split || !tx.data.splittable) {
    return (
      <Screen edges={[]}>
        <Stack.Screen options={{ title: 'Split this' }} />
        <Empty title={tx.data.split ? 'Already split' : 'Can’t split this'}
          body={tx.data.split ? `This payment is already shared in ${tx.data.splitInfo?.groupName || 'a group'}.` : 'Only spending can be split — credits and refunds can’t.'} />
        <Button title="Back" variant="ghost" onPress={() => router.back()} />
      </Screen>
    );
  }

  if (!groups.length) {
    return (
      <Screen edges={[]}>
        <Stack.Screen options={{ title: 'Split this' }} />
        <Empty title="No group to split with"
          body={`${groupsQ.data?.length ? `None of your groups use ${currency}.` : 'You’re not in a group yet.'} Make one for your flat, hostel room or trip — friends without Clario can be added by name.`} />
        <Button title="Open Split expenses" onPress={() => router.replace('/splits')} />
      </Screen>
    );
  }

  const me = g ? String(g.me) : null;
  const nameOf = g ? Object.fromEntries(g.members.map((m) => [String(m.id), m.isMe ? 'You' : m.name])) : {};
  const sumValues = included.reduce((s, mid) => s + (Number(values[mid]) || 0), 0);
  const myShare = !me || !included.includes(me) ? 0
    : method === 'equal' ? (equalShares(full, included.length)[included.indexOf(me)] || 0)
      : (Number(values[me]) || 0);

  const submit = () => {
    setError('');
    if (!me || !included.includes(me)) { setError('Include yourself — your share stays as your spending.'); return; }
    if (included.length < 2) { setError('Choose at least one other person.'); return; }
    split.mutate({
      groupId, splitMethod: method,
      participants: method === 'equal' ? included : included.map((mid) => ({ memberId: mid, value: Number(String(values[mid] || '0').replace(/,/g, '')) || 0 })),
    });
  };

  return (
    <Screen edges={[]}>
      <Stack.Screen options={{ title: 'Split this' }} />
      <Card style={{ gap: 4 }}>
        <Text variant="heading">{title}</Text>
        <Text variant="small">{fmt(full)} · {new Date(tx.data.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</Text>
      </Card>

      <Card style={{ gap: 12 }}>
        <Text variant="caption">Group</Text>
        <Segmented scroll value={groupId} onChange={setGroupId} options={groups.map((x) => [String(x.id), x.name])} />
        {!g ? <Loading /> : (
          <>
            <Text variant="caption">Split</Text>
            <Segmented value={method} onChange={setMethod} options={[['equal', 'Equally'], ['exact', 'Exact amounts']]} />
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {g.members.map((m) => {
                const mid = String(m.id);
                const on = included.includes(mid);
                return <Button key={mid} small variant={on ? 'primary' : 'default'} title={`${nameOf[mid]}${!m.isUser && !m.isMe ? ' · guest' : ''}`}
                  onPress={() => setIncluded(on ? included.filter((x) => x !== mid) : [...included, mid])} />;
              })}
            </View>
            {method === 'exact' && included.map((mid) => (
              <Field key={mid} label={`${nameOf[mid]} (${currency})`} keyboardType="decimal-pad" value={values[mid] ?? ''}
                onChangeText={(v) => setValues({ ...values, [mid]: v })} placeholder="0.00" />
            ))}
            {method === 'exact' && <Text variant="small">{fmt(sumValues)} of {fmt(full)}</Text>}
            <Text variant="small">
              Your spending becomes your share, {fmt(myShare)}. The other {fmt(Math.max(0, full - myShare))} is owed to you in {g.name}.
            </Text>
          </>
        )}
      </Card>

      {!!error && <Text variant="small" color={t.red}>{error}</Text>}
      <Button title="Split" onPress={submit} loading={split.isPending} disabled={!g} />
      <Button title="Cancel" variant="ghost" onPress={() => router.back()} />
    </Screen>
  );
}
