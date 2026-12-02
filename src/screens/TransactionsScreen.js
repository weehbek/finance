import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { formatMoney, getTotals, sortByDate } from '../helpers';
import ScreenLayout from '../components/ScreenLayout';
import TransactionItem from '../components/TransactionItem';
import EmptyState from '../components/EmptyState';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
];

// Screen 6: Transactions - full history with filters.
// params.category (optional) shows only one category (opened from Categories screen)
export default function TransactionsScreen({ navigate, goBack, params, data }) {
  const [filter, setFilter] = useState(params.category ? 'expense' : 'all');
  const [category, setCategory] = useState(params.category || '');

  // Filter the list step by step
  let list = sortByDate(data.transactions);
  if (filter !== 'all') list = list.filter((item) => item.type === filter);
  if (category !== '') list = list.filter((item) => item.category === category);

  const totals = getTotals(data.transactions);

  const header = (
    <View style={styles.summaryRow}>
      <View style={styles.summaryItem}>
        <Text style={styles.summaryLabel}>Total income</Text>
        <Text style={styles.summaryValue}>{formatMoney(totals.income)}</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.summaryItem}>
        <Text style={styles.summaryLabel}>Total expense</Text>
        <Text style={styles.summaryValue}>{formatMoney(totals.expense)}</Text>
      </View>
    </View>
  );

  return (
    <ScreenLayout
      title="Transactions"
      onBack={goBack}
      rightIcon="add"
      onRightPress={() => navigate('AddExpense')}
      header={header}
    >
      <View style={styles.filters}>
        {FILTERS.map((item) => {
          const isActive = item.value === filter;
          return (
            <TouchableOpacity
              key={item.value}
              style={[styles.chip, isActive ? styles.chipActive : null]}
              onPress={() => setFilter(item.value)}
            >
              <Text style={[styles.chipText, isActive ? styles.chipTextActive : null]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {category !== '' ? (
        <TouchableOpacity style={styles.categoryChip} onPress={() => setCategory('')}>
          <Text style={styles.categoryChipText}>Category: {category}</Text>
          <Ionicons name="close" size={16} color={COLORS.darkGreen} />
        </TouchableOpacity>
      ) : null}

      <Text style={styles.count}>{list.length} transactions</Text>

      {list.length === 0 ? (
        <EmptyState icon="search-outline" title="Nothing here" text="There are no transactions for this filter yet." />
      ) : (
        list.map((item) => (
          <TransactionItem
            key={item.id}
            transaction={item}
            onPress={() => navigate('TransactionDetails', { id: item.id })}
          />
        ))
      )}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  summaryRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.deepGreen,
    borderRadius: 22,
    padding: 16,
    marginTop: 16,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  summaryLabel: {
    color: COLORS.onDarkMuted,
    fontSize: 13,
  },
  summaryValue: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '800',
    marginTop: 4,
    fontVariant: ['tabular-nums'],
  },
  filters: {
    flexDirection: 'row',
    backgroundColor: COLORS.paleGreen,
    borderRadius: 22,
    padding: 4,
    marginBottom: 14,
  },
  chip: {
    flex: 1,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    backgroundColor: COLORS.darkGreen,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  chipTextActive: {
    color: COLORS.white,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: COLORS.lightGreen,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginBottom: 12,
  },
  categoryChipText: {
    color: COLORS.darkGreen,
    fontWeight: '600',
    fontSize: 13,
    marginRight: 6,
  },
  count: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginBottom: 4,
  },
});
