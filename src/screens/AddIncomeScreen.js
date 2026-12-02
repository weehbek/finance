import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme';
import { formatMoney, getTotals } from '../helpers';
import ScreenLayout from '../components/ScreenLayout';
import TypeSwitch from '../components/TypeSwitch';
import TransactionForm from '../components/TransactionForm';

// Screen 8: Add Income
export default function AddIncomeScreen({ goBack, replace, data, actions }) {
  const balance = getTotals(data.transactions).balance;

  function handleSave(transaction) {
    actions.addTransaction(transaction);
    goBack();
  }

  const header = (
    <View>
      <Text style={styles.label}>Current balance</Text>
      <Text style={styles.balance}>{formatMoney(balance)}</Text>
      {/* Switch to the "Add Expense" screen */}
      <TypeSwitch activeType="income" onChange={(type) => type === 'expense' && replace('AddExpense')} />
    </View>
  );

  return (
    <ScreenLayout title="Add Income" onBack={goBack} header={header}>
      <TransactionForm type="income" balance={balance} onSave={handleSave} />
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
