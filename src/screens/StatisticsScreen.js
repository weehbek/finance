import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../theme';
import {
  formatMoney,
  getExpensesByCategory,
  getMonthlyHistory,
  getThisMonthTransactions,
  getTotals,
} from '../helpers';
import ScreenLayout from '../components/ScreenLayout';
import SectionTitle from '../components/SectionTitle';
import ProgressBar from '../components/ProgressBar';
import EmptyState from '../components/EmptyState';

const CHART_HEIGHT = 140; // height of the tallest bar in pixels

// Screen 10: Statistics - totals, bar chart for 6 months, spending by category
export default function StatisticsScreen({ navigate, goBack, data }) {
  const [period, setPeriod] = useState('month'); // 'month' or 'all'

  const periodTransactions = period === 'month' ? getThisMonthTransactions(data.transactions) : data.transactions;
  const totals = getTotals(periodTransactions);
  const categories = getExpensesByCategory(periodTransactions);

  // Data for the bar chart
  const months = getMonthlyHistory(data.transactions, 6);
  let maxValue = 1;
  months.forEach((month) => {
    maxValue = Math.max(maxValue, month.income, month.expense);
  });

  const header = (
    <View>
      <View style={styles.periodSwitch}>
        {[
          { value: 'month', label: 'This month' },
          { value: 'all', label: 'All time' },
        ].map((item) => {
          const isActive = item.value === period;
          return (
            <TouchableOpacity
              key={item.value}
              style={[styles.periodOption, isActive ? styles.periodActive : null]}
              onPress={() => setPeriod(item.value)}
            >
              <Text style={[styles.periodText, isActive ? styles.periodTextActive : null]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <Text style={styles.netLabel}>Income minus expenses</Text>
      <Text style={styles.netValue}>{formatMoney(totals.balance)}</Text>
    </View>
  );

  return (
    <ScreenLayout title="Statistics" onBack={goBack} header={header}>
      <View style={styles.totalsRow}>
        <View style={[styles.totalBox, styles.incomeBox]}>
          <Text style={styles.totalLabel}>Income</Text>
          <Text style={[styles.totalValue, { color: COLORS.income }]}>{formatMoney(totals.income)}</Text>
        </View>
        <View style={[styles.totalBox, styles.expenseBox]}>
          <Text style={styles.totalLabel}>Expense</Text>
          <Text style={[styles.totalValue, { color: COLORS.expense }]}>{formatMoney(totals.expense)}</Text>
        </View>
      </View>

      {/* Simple bar chart made of Views */}
      <SectionTitle title="Last 6 months" />
      <View style={styles.chartCard}>
        <View style={styles.chart}>
          {months.map((month, index) => (
            <View key={index} style={styles.chartColumn}>
              <View style={styles.barsPair}>
                <View style={[styles.bar, styles.barIncome, { height: (month.income / maxValue) * CHART_HEIGHT }]} />
                <View style={[styles.bar, styles.barExpense, { height: (month.expense / maxValue) * CHART_HEIGHT }]} />
              </View>
              <Text style={styles.monthLabel}>{month.label}</Text>
            </View>
          ))}
        </View>
        <View style={styles.legend}>
          <View style={[styles.legendDot, styles.barIncome]} />
          <Text style={styles.legendText}>Income</Text>
          <View style={[styles.legendDot, styles.barExpense]} />
          <Text style={styles.legendText}>Expense</Text>
        </View>
      </View>

      <SectionTitle title="Spending by category" actionText="All categories" onActionPress={() => navigate('Categories')} />
      {categories.length === 0 ? (
        <EmptyState icon="pie-chart-outline" title="No expenses" text="Expenses for this period will appear here." />
      ) : (
        categories.map((category) => {
          const share = totals.expense > 0 ? category.total / totals.expense : 0;
          return (
            <View key={category.name} style={styles.categoryRow}>
              <View style={styles.categoryTop}>
                <Text style={styles.categoryName}>{category.name}</Text>
                <Text style={styles.categoryValue}>
                  {formatMoney(category.total)} · {Math.round(share * 100)}%
                </Text>
              </View>
              <ProgressBar progress={share} color={COLORS.darkGreen} height={8} />
            </View>
          );
        })
      )}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  periodSwitch: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 22,
    padding: 4,
    marginTop: 16,
  },
  periodOption: {
    flex: 1,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  periodActive: {
    backgroundColor: COLORS.lightGreen,
  },
  periodText: {
    color: COLORS.onDarkMuted,
    fontWeight: '600',
    fontSize: 14,
  },
  periodTextActive: {
    color: COLORS.darkGreen,
    fontWeight: '700',
  },
  netLabel: {
    color: COLORS.onDarkMuted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 18,
  },
  netValue: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 4,
    fontVariant: ['tabular-nums'],
  },
  totalsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalBox: {
    width: '48%',
    borderRadius: 20,
    padding: 16,
  },
  incomeBox: {
    backgroundColor: COLORS.lightGreen,
  },
  expenseBox: {
    backgroundColor: COLORS.expenseLight,
  },
  totalLabel: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
  totalValue: {
    fontSize: 17,
    fontWeight: '800',
    marginTop: 4,
    fontVariant: ['tabular-nums'],
  },
  chartCard: {
    backgroundColor: COLORS.paleGreen,
    borderRadius: 20,
    padding: 16,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  chartColumn: {
    flex: 1,
    alignItems: 'center',
  },
  barsPair: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: CHART_HEIGHT,
  },
  bar: {
    width: 12,
    borderRadius: 6,
    marginHorizontal: 2,
  },
  barIncome: {
    backgroundColor: '#8FD3AB',
  },
  barExpense: {
    backgroundColor: COLORS.darkGreen,
  },
  monthLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 8,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
    marginLeft: 12,
  },
  legendText: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
  categoryRow: {
    marginBottom: 16,
  },
  categoryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  categoryValue: {
    fontSize: 14,
    color: COLORS.textMuted,
    fontVariant: ['tabular-nums'],
  },
});
