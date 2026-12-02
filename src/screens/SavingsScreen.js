import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { formatMoney, getTotals, parseAmount } from '../helpers';
import ScreenLayout from '../components/ScreenLayout';
import SectionTitle from '../components/SectionTitle';
import ProgressBar from '../components/ProgressBar';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import EmptyState from '../components/EmptyState';

// Screen 13: Savings - financial goals. Create a goal and add money to it.
export default function SavingsScreen({ goBack, data, actions }) {
  // Form "New goal"
  const [title, setTitle] = useState('');
  const [targetText, setTargetText] = useState('');
  const [goalErrors, setGoalErrors] = useState({});

  // Form "Add money" (opened for one goal at a time)
  const [selectedGoalId, setSelectedGoalId] = useState('');
  const [depositText, setDepositText] = useState('');
  const [depositError, setDepositError] = useState('');

  const balance = getTotals(data.transactions).balance;
  let totalSaved = 0;
  data.goals.forEach((goal) => {
    totalSaved += goal.saved;
  });

  function handleCreateGoal() {
    const target = parseAmount(targetText);
    const newErrors = {};
    if (title.trim().length < 2) newErrors.title = 'Enter a goal name';
    if (isNaN(target) || target <= 0) newErrors.target = 'Enter a target amount greater than 0';
    setGoalErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    actions.addGoal(title.trim(), Math.round(target));
    setTitle('');
    setTargetText('');
  }

  function openDeposit(goalId) {
    setSelectedGoalId(goalId === selectedGoalId ? '' : goalId);
    setDepositText('');
    setDepositError('');
  }

  function handleDeposit(goal) {
    const amount = parseAmount(depositText);
    const left = goal.target - goal.saved;
    if (isNaN(amount) || amount <= 0) {
      setDepositError('Enter an amount greater than 0');
      return;
    }
    if (amount > balance) {
      setDepositError('Not enough money. Your balance is ' + formatMoney(balance));
      return;
    }
    if (amount > left) {
      setDepositError('Only ' + formatMoney(left) + ' left to reach this goal');
      return;
    }
    actions.addToGoal(goal.id, Math.round(amount));
    setSelectedGoalId('');
  }

  function handleDeleteGoal(goal) {
    Alert.alert('Delete goal?', '"' + goal.title + '" will be removed.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => actions.deleteGoal(goal.id) },
    ]);
  }

  const header = (
    <View style={styles.header}>
      <Text style={styles.headerLabel}>Total saved</Text>
      <Text style={styles.headerValue}>{formatMoney(totalSaved)}</Text>
      <Text style={styles.headerHint}>{data.goals.length} {data.goals.length === 1 ? 'goal' : 'goals'}</Text>
    </View>
  );

  return (
    <ScreenLayout title="Savings" onBack={goBack} header={header}>
      {data.goals.length === 0 ? (
        <EmptyState icon="flag-outline" title="No goals yet" text="Create your first goal below, for example a new laptop." />
      ) : null}

      {data.goals.map((goal) => {
        const progress = goal.saved / goal.target;
        const isCompleted = goal.saved >= goal.target;
        const isSelected = goal.id === selectedGoalId;

        return (
          <View key={goal.id} style={styles.goalCard}>
            <View style={styles.goalTop}>
              <View style={styles.goalIcon}>
                <Ionicons name={isCompleted ? 'trophy-outline' : 'flag-outline'} size={20} color={COLORS.darkGreen} />
              </View>
              <View style={styles.goalInfo}>
                <Text style={styles.goalTitle}>{goal.title}</Text>
                <Text style={styles.goalAmounts}>
                  {formatMoney(goal.saved)} / {formatMoney(goal.target)}
                </Text>
              </View>
              <TouchableOpacity onPress={() => handleDeleteGoal(goal)}>
                <Ionicons name="trash-outline" size={20} color={COLORS.textMuted} />
              </TouchableOpacity>
            </View>

            <ProgressBar progress={progress} color={isCompleted ? COLORS.darkGreen : COLORS.green} trackColor={COLORS.white} />

            <View style={styles.goalBottom}>
              <Text style={styles.percent}>{isCompleted ? 'Goal reached!' : Math.round(progress * 100) + '% saved'}</Text>
              {!isCompleted ? (
                <TouchableOpacity style={styles.addMoney} onPress={() => openDeposit(goal.id)}>
                  <Ionicons name={isSelected ? 'close' : 'add'} size={16} color={COLORS.white} />
                  <Text style={styles.addMoneyText}>{isSelected ? 'Cancel' : 'Add money'}</Text>
                </TouchableOpacity>
              ) : null}
            </View>

            {isSelected ? (
              <View>
                <View style={styles.depositRow}>
                  <TextInput
                    style={styles.depositInput}
                    value={depositText}
                    onChangeText={setDepositText}
                    placeholder="Amount, ₸"
                    placeholderTextColor={COLORS.placeholder}
                    keyboardType="number-pad"
                    maxLength={10}
                  />
                  <TouchableOpacity style={styles.depositButton} onPress={() => handleDeposit(goal)}>
                    <Text style={styles.depositButtonText}>Add</Text>
                  </TouchableOpacity>
                </View>
                {depositError ? <Text style={styles.error}>{depositError}</Text> : null}
              </View>
            ) : null}
          </View>
        );
      })}

      <SectionTitle title="New goal" />
      <AppInput
        label="Goal name"
        icon="flag-outline"
        value={title}
        onChangeText={setTitle}
        placeholder="e.g. New phone"
        maxLength={30}
        error={goalErrors.title}
      />
      <AppInput
        label="Target amount"
        icon="cash-outline"
        value={targetText}
        onChangeText={setTargetText}
        placeholder="e.g. 300000"
        keyboardType="number-pad"
        maxLength={10}
        error={goalErrors.target}
      />
      <AppButton title="Create goal" icon="add" onPress={handleCreateGoal} />
      <Text style={styles.hint}>Money you add to a goal is taken from your balance.</Text>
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
  goalCard: {
    backgroundColor: COLORS.paleGreen,
    borderRadius: 22,
    padding: 16,
    marginBottom: 12,
  },
  goalTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  goalIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  goalInfo: {
    flex: 1,
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  goalAmounts: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 2,
    fontVariant: ['tabular-nums'],
  },
  goalBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  percent: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.green,
  },
  addMoney: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.darkGreen,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  addMoneyText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 4,
  },
  depositRow: {
    flexDirection: 'row',
    marginTop: 12,
  },
  depositInput: {
    flex: 1,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    fontSize: 15,
    color: COLORS.text,
  },
  depositButton: {
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.green,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  depositButtonText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 15,
  },
  error: {
    color: COLORS.expense,
    fontSize: 13,
    marginTop: 6,
  },
  hint: {
    fontSize: 13,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 12,
  },
});
