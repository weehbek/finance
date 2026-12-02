import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { EXPENSE_CATEGORIES } from '../data';
import { formatMoney, getExpensesByCategory, getThisMonthTransactions, getTotals } from '../helpers';
import ScreenLayout from '../components/ScreenLayout';
import ProgressBar from '../components/ProgressBar';

// Screen 12: Categories - how much was spent in each expense category this month.
// Tap a category to see its transactions.
export default function CategoriesScreen({ navigate, goBack, data }) {
  const monthTransactions = getThisMonthTransactions(data.transactions);
  const totalSpent = getTotals(monthTransactions).expense;
  const spentByCategory = getExpensesByCategory(monthTransactions);

  // Find the spent amount for one category (0 if nothing was spent)
  function getCategoryInfo(name) {
    const found = spentByCategory.find((item) => item.name === name);
    return found ? found : { total: 0, count: 0 };
  }

  const header = (
    <View style={styles.header}>
      <Text style={styles.headerLabel}>Spent this month</Text>
      <Text style={styles.headerValue}>{formatMoney(totalSpent)}</Text>
      <Text style={styles.headerHint}>in {spentByCategory.length} of {EXPENSE_CATEGORIES.length} categories</Text>
    </View>
  );

  return (
    <ScreenLayout title="Categories" onBack={goBack} rightIcon="add" onRightPress={() => navigate('AddExpense')} header={header}>
      {EXPENSE_CATEGORIES.map((category) => {
        const info = getCategoryInfo(category.name);
        const share = totalSpent > 0 ? info.total / totalSpent : 0;
        return (
          <TouchableOpacity
            key={category.name}
            style={styles.row}
            onPress={() => navigate('Transactions', { category: category.name })}
            activeOpacity={0.7}
          >
            <View style={styles.iconBox}>
              <Ionicons name={category.icon} size={22} color={COLORS.darkGreen} />
            </View>
            <View style={styles.info}>
              <View style={styles.infoTop}>
                <Text style={styles.name}>{category.name}</Text>
                <Text style={styles.amount}>{formatMoney(info.total)}</Text>
              </View>
              <ProgressBar progress={share} height={6} />
              <Text style={styles.count}>
                {info.count} {info.count === 1 ? 'transaction' : 'transactions'} · {Math.round(share * 100)}%
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginTop: 12,
  },
  headerLabel: {
    color: COLORS.onDarkMuted,
    fontSize: 14,
  },
  headerValue: {
    color: COLORS.white,
    fontSize: 32,
    fontWeight: '800',
    marginTop: 4,
    fontVariant: ['tabular-nums'],
  },
  headerHint: {
    color: COLORS.onDarkMuted,
    fontSize: 13,
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: COLORS.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  info: {
    flex: 1,
  },
  infoTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  amount: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    fontVariant: ['tabular-nums'],
  },
  count: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 6,
  },
});
