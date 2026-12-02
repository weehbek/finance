import { Alert, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme';
import { formatMoney, getThisMonthTransactions, getTotals } from '../helpers';
import ScreenLayout from '../components/ScreenLayout';
import TypeSwitch from '../components/TypeSwitch';
import TransactionForm from '../components/TransactionForm';

// Screen 9: Add Expense
export default function AddExpenseScreen({ goBack, replace, data, actions }) {
  const balance = getTotals(data.transactions).balance;
  const spentThisMonth = getTotals(getThisMonthTransactions(data.transactions)).expense;

  function handleSave(transaction) {
    actions.addTransaction(transaction);

    // Warn the user if this expense goes over the monthly budget
    const spentAfter = spentThisMonth + transaction.amount;
    if (data.budget > 0 && spentAfter > data.budget && spentThisMonth <= data.budget) {
      Alert.alert(
        'Budget exceeded',
        'You have spent ' + formatMoney(spentAfter) + ' of your ' + formatMoney(data.budget) + ' monthly budget.'
      );
    }
    goBack();
  }

  const header = (
    <View>
      <Text style={styles.label}>Available to spend</Text>
      <Text style={styles.balance}>{formatMoney(balance)}</Text>
      {/* Switch to the "Add Income" screen */}
      <TypeSwitch activeType="expense" onChange={(type) => type === 'income' && replace('AddIncome')} />
    </View>
  );

  return (
    <ScreenLayout title="Add Expense" onBack={goBack} header={header}>
      <TransactionForm type="expense" balance={balance} onSave={handleSave} />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  label: {
    color: COLORS.onDarkMuted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 12,
  },
  balance: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 4,
    fontVariant: ['tabular-nums'],
  },
});
