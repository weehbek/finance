import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { formatMoney, getThisMonthTransactions, getTotals, parseAmount } from '../helpers';
import ScreenLayout from '../components/ScreenLayout';
import SectionTitle from '../components/SectionTitle';
import ProgressBar from '../components/ProgressBar';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';

const QUICK_AMOUNTS = [100000, 200000, 300000];

// Screen 11: Budget - set a monthly limit and see how much is left
export default function BudgetScreen({ goBack, data, actions }) {
  const [budgetText, setBudgetText] = useState(data.budget > 0 ? String(data.budget) : '');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const spent = getTotals(getThisMonthTransactions(data.transactions)).expense;
  const budget = data.budget;
  const remaining = budget - spent;
  const progress = budget > 0 ? spent / budget : 0;
  const isOverBudget = budget > 0 && spent > budget;

  // How many days are left in this month (today included)
  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const daysLeft = daysInMonth - today.getDate() + 1;
  const perDay = remaining > 0 ? remaining / daysLeft : 0;

  function handleSave() {
    const amount = parseAmount(budgetText);
    if (isNaN(amount) || amount <= 0) {
      setError('Enter a budget greater than 0');
      setMessage('');
      return;
    }
    if (amount > 100000000) {
      setError('Budget is too large');
      setMessage('');
      return;
    }
    setError('');
    actions.setBudget(Math.round(amount));
    setMessage('Budget saved');
  }

  const header = (
    <View style={styles.header}>
      <Text style={styles.headerLabel}>Monthly budget</Text>
      <Text style={styles.headerValue}>{budget > 0 ? formatMoney(budget) : 'Not set'}</Text>
    </View>
  );

  return (
    <ScreenLayout title="Budget" onBack={goBack} header={header}>
      {budget > 0 ? (
        <View style={styles.progressCard}>
          <View style={styles.progressTop}>
            <Text style={styles.progressTitle}>Spent this month</Text>
            <Text style={[styles.percent, isOverBudget ? styles.redText : null]}>{Math.round(progress * 100)}%</Text>
          </View>
          <ProgressBar progress={progress} color={isOverBudget ? COLORS.expense : COLORS.green} height={14} />
          <Text style={styles.progressText}>
            {formatMoney(spent)} of {formatMoney(budget)}
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>{isOverBudget ? 'Over budget' : 'Left'}</Text>
              <Text style={[styles.statValue, isOverBudget ? styles.redText : null]}>{formatMoney(Math.abs(remaining))}</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>
                {daysLeft === 1 ? 'Today (last day)' : 'Per day (' + daysLeft + ' days left)'}
              </Text>
              <Text style={styles.statValue}>{formatMoney(perDay)}</Text>
            </View>
          </View>

          {isOverBudget ? (
            <View style={styles.warning}>
              <Ionicons name="warning-outline" size={18} color={COLORS.expense} />
              <Text style={styles.warningText}>You spent more than planned. Try to cut costs until the end of the month.</Text>
            </View>
          ) : null}
        </View>
      ) : null}

      <SectionTitle title={budget > 0 ? 'Change budget' : 'Set your budget'} />
      <AppInput
        label="Amount per month"
        icon="cash-outline"
        value={budgetText}
        onChangeText={(text) => {
          setBudgetText(text);
          setMessage('');
        }}
        placeholder="e.g. 200000"
        keyboardType="number-pad"
        maxLength={10}
        error={error}
      />

      <View style={styles.quickRow}>
        {QUICK_AMOUNTS.map((amount) => (
          <TouchableOpacity key={amount} style={styles.quickChip} onPress={() => setBudgetText(String(amount))}>
            <Text style={styles.quickText}>{formatMoney(amount)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <AppButton title="Save budget" icon="checkmark" onPress={handleSave} />
      {message ? <Text style={styles.success}>{message}</Text> : null}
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
  progressCard: {
    backgroundColor: COLORS.paleGreen,
    borderRadius: 22,
    padding: 18,
    marginBottom: 8,
  },
  progressTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  percent: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.green,
  },
  redText: {
    color: COLORS.expense,
  },
  progressText: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 8,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 16,
  },
  stat: {
    flex: 1,
  },
  statLabel: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
  statValue: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 4,
    fontVariant: ['tabular-nums'],
  },
  warning: {
    flexDirection: 'row',
    backgroundColor: COLORS.expenseLight,
    borderRadius: 14,
    padding: 12,
    marginTop: 16,
  },
  warningText: {
    flex: 1,
    color: COLORS.expense,
    fontSize: 13,
    lineHeight: 18,
    marginLeft: 8,
  },
  quickRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  quickChip: {
    width: '31.5%',
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickText: {
    color: COLORS.darkGreen,
    fontWeight: '700',
    fontSize: 13,
  },
  success: {
    color: COLORS.green,
    textAlign: 'center',
    fontWeight: '700',
    marginTop: 12,
  },
});
