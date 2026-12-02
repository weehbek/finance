import { Alert, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { getCategoryIcon } from '../data';
import { formatDate, formatMoney, formatTime } from '../helpers';
import ScreenLayout from '../components/ScreenLayout';
import AppButton from '../components/AppButton';
import EmptyState from '../components/EmptyState';

// Screen 7: Transaction Details - all info about one transaction + delete
export default function TransactionDetailsScreen({ goBack, params, data, actions }) {
  const transaction = data.transactions.find((item) => item.id === params.id);

  if (!transaction) {
    return (
      <ScreenLayout title="Details" onBack={goBack}>
        <EmptyState icon="alert-circle-outline" title="Not found" text="This transaction was deleted." />
      </ScreenLayout>
    );
  }

  const isIncome = transaction.type === 'income';

  function handleDelete() {
    Alert.alert('Delete transaction?', 'The balance will be updated. This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          actions.deleteTransaction(transaction.id);
          goBack();
        },
      },
    ]);
  }

  const rows = [
    { label: 'Type', value: isIncome ? 'Income' : 'Expense' },
    { label: 'Category', value: transaction.category },
    { label: 'Date', value: formatDate(transaction.date) },
    { label: 'Time', value: formatTime(transaction.date) },
    { label: 'Note', value: transaction.note || '—' },
  ];

  const header = (
    <View style={styles.header}>
      <View style={styles.iconCircle}>
        <Ionicons name={getCategoryIcon(transaction.category, transaction.type)} size={28} color={COLORS.darkGreen} />
      </View>
      <Text style={styles.amount} adjustsFontSizeToFit numberOfLines={1}>
        {isIncome ? '+' : '-'}{formatMoney(transaction.amount)}
      </Text>
      <Text style={styles.category}>{transaction.category}</Text>
    </View>
  );

  return (
    <ScreenLayout title="Details" onBack={goBack} header={header}>
      <View style={styles.infoBox}>
        {rows.map((row, index) => (
          <View key={row.label} style={[styles.row, index === rows.length - 1 ? styles.lastRow : null]}>
            <Text style={styles.label}>{row.label}</Text>
            <Text style={styles.value}>{row.value}</Text>
          </View>
        ))}
      </View>

      <AppButton title="Delete transaction" variant="danger" icon="trash-outline" onPress={handleDelete} />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginTop: 16,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 24,
    backgroundColor: COLORS.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  amount: {
    color: COLORS.white,
    fontSize: 34,
    fontWeight: '800',
    marginTop: 14,
    fontVariant: ['tabular-nums'],
  },
  category: {
    color: COLORS.onDarkMuted,
    fontSize: 15,
    marginTop: 4,
  },
  infoBox: {
    backgroundColor: COLORS.paleGreen,
    borderRadius: 20,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  label: {
    fontSize: 14,
    color: COLORS.textMuted,
  },
  value: {
    flex: 1,
    textAlign: 'right',
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: 16,
  },
});
