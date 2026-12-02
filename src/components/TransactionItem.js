import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { getCategoryIcon } from '../data';
import { formatDate, formatMoney } from '../helpers';

// One row in a list of transactions
export default function TransactionItem({ transaction, onPress }) {
  const isIncome = transaction.type === 'income';
  const subtitle = transaction.note
    ? transaction.note + ' · ' + formatDate(transaction.date)
    : formatDate(transaction.date);

  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.iconBox, isIncome ? styles.iconIncome : styles.iconExpense]}>
        <Ionicons
          name={getCategoryIcon(transaction.category, transaction.type)}
          size={20}
          color={isIncome ? COLORS.income : COLORS.expense}
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.title}>{transaction.category}</Text>
        <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text>
      </View>

      <Text style={[styles.amount, { color: isIncome ? COLORS.income : COLORS.expense }]}>
        {isIncome ? '+' : '-'}{formatMoney(transaction.amount)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconIncome: {
    backgroundColor: COLORS.lightGreen,
  },
  iconExpense: {
    backgroundColor: COLORS.expenseLight,
  },
  info: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 3,
  },
  amount: {
    fontSize: 15,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
});
