import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { formatMoney, getInitials, getThisMonthTransactions, getTotals, sortByDate } from '../helpers';
import ScreenLayout from '../components/ScreenLayout';
import SectionTitle from '../components/SectionTitle';
import TransactionItem from '../components/TransactionItem';
import ProgressBar from '../components/ProgressBar';
import EmptyState from '../components/EmptyState';

const QUICK_ACTIONS = [
  { title: 'Income', icon: 'arrow-down', screen: 'AddIncome' },
  { title: 'Expense', icon: 'arrow-up', screen: 'AddExpense' },
  { title: 'Budget', icon: 'calculator-outline', screen: 'Budget' },
  { title: 'Categories', icon: 'grid-outline', screen: 'Categories' },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

// Screen 5: Home - balance, quick actions, budget, savings, recent transactions
export default function HomeScreen({ navigate, data, actions }) {
  const allTotals = getTotals(data.transactions);
  const monthTotals = getTotals(getThisMonthTransactions(data.transactions));
  const recentTransactions = sortByDate(data.transactions).slice(0, 5);
  const hideBalance = data.settings.hideBalance;
  const firstGoal = data.goals[0];

  // Budget progress for this month (0..1)
  const budgetProgress = data.budget > 0 ? monthTotals.expense / data.budget : 0;
  const isOverBudget = budgetProgress > 1;

  function showMoney(amount) {
    return hideBalance ? '••••• ₸' : formatMoney(amount);
  }

  const header = (
    <View>
      <View style={styles.topRow}>
        <TouchableOpacity style={styles.avatar} onPress={() => navigate('Profile')}>
          <Text style={styles.avatarText}>{getInitials(data.account.name)}</Text>
        </TouchableOpacity>
        <View style={styles.greetingBox}>
          <Text style={styles.greeting}>{getGreeting()},</Text>
          <Text style={styles.name} numberOfLines={1}>{data.account.name}</Text>
        </View>
        <TouchableOpacity style={styles.iconButton} onPress={() => navigate('Settings')}>
          <Ionicons name="settings-outline" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      {/* Balance card */}
      <View style={styles.balanceCard}>
        <View style={styles.circleBig} />
        <View style={styles.circleSmall} />

        <View style={styles.balanceTop}>
          <Text style={styles.balanceLabel}>Total balance</Text>
          <TouchableOpacity onPress={() => actions.updateSettings({ hideBalance: !hideBalance })}>
            <Ionicons name={hideBalance ? 'eye-off-outline' : 'eye-outline'} size={20} color={COLORS.onDarkMuted} />
          </TouchableOpacity>
        </View>
        <Text style={styles.balance} adjustsFontSizeToFit numberOfLines={1}>
          {showMoney(allTotals.balance)}
        </Text>

        <View style={styles.monthRow}>
          <View style={styles.monthItem}>
            <View style={styles.monthIcon}>
              <Ionicons name="arrow-down" size={14} color={COLORS.darkGreen} />
            </View>
            <View>
              <Text style={styles.monthLabel}>Income this month</Text>
              <Text style={styles.monthValue}>{showMoney(monthTotals.income)}</Text>
            </View>
          </View>
          <View style={styles.monthItem}>
            <View style={styles.monthIcon}>
              <Ionicons name="arrow-up" size={14} color={COLORS.darkGreen} />
            </View>
            <View>
              <Text style={styles.monthLabel}>Spent this month</Text>
              <Text style={styles.monthValue}>{showMoney(monthTotals.expense)}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <ScreenLayout header={header}>
      {/* Quick actions */}
      <View style={styles.actionsRow}>
        {QUICK_ACTIONS.map((action) => (
          <TouchableOpacity key={action.title} style={styles.action} onPress={() => navigate(action.screen)}>
            <View style={styles.actionIcon}>
              <Ionicons name={action.icon} size={22} color={COLORS.darkGreen} />
            </View>
            <Text style={styles.actionText}>{action.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Monthly budget */}
      <TouchableOpacity style={styles.infoCard} onPress={() => navigate('Budget')} activeOpacity={0.8}>
        <View style={styles.infoTop}>
          <Text style={styles.infoTitle}>Monthly budget</Text>
          <Text style={[styles.infoValue, isOverBudget ? styles.overBudget : null]}>
            {data.budget > 0 ? Math.round(budgetProgress * 100) + '%' : 'Not set'}
          </Text>
        </View>
        {data.budget > 0 ? (
          <View>
            <ProgressBar progress={budgetProgress} color={isOverBudget ? COLORS.expense : COLORS.green} />
            <Text style={styles.infoText}>
              {formatMoney(monthTotals.expense)} of {formatMoney(data.budget)} spent
            </Text>
          </View>
        ) : (
          <Text style={styles.infoText}>Tap to set a spending limit for this month</Text>
        )}
      </TouchableOpacity>

      {/* Savings preview */}
      <TouchableOpacity style={styles.infoCard} onPress={() => navigate('Savings')} activeOpacity={0.8}>
        <View style={styles.infoTop}>
          <Text style={styles.infoTitle}>{firstGoal ? firstGoal.title : 'Savings goals'}</Text>
          <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
        </View>
        {firstGoal ? (
          <View>
            <ProgressBar progress={firstGoal.saved / firstGoal.target} />
            <Text style={styles.infoText}>
              {formatMoney(firstGoal.saved)} of {formatMoney(firstGoal.target)} saved
            </Text>
          </View>
        ) : (
          <Text style={styles.infoText}>Create a goal and save money for it</Text>
        )}
      </TouchableOpacity>

      <SectionTitle title="Recent transactions" actionText="See all" onActionPress={() => navigate('Transactions')} />
      {recentTransactions.length === 0 ? (
        <EmptyState
          icon="receipt-outline"
          title="No transactions yet"
          text="Add your first income with the Income button above."
        />
      ) : (
        recentTransactions.map((item) => (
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.darkGreen,
    fontWeight: '800',
    fontSize: 15,
  },
  greetingBox: {
    flex: 1,
    marginHorizontal: 12,
  },
  greeting: {
    color: COLORS.onDarkMuted,
    fontSize: 13,
  },
  name: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '700',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceCard: {
    backgroundColor: COLORS.deepGreen,
    borderRadius: 28,
    padding: 22,
    marginTop: 20,
    overflow: 'hidden',
  },
  // Two decorative circles in the corner of the card
  circleBig: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(220,242,227,0.07)',
    top: -70,
    right: -50,
  },
  circleSmall: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(220,242,227,0.08)',
    top: 40,
    right: 50,
  },
  balanceTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceLabel: {
    color: COLORS.onDarkMuted,
    fontSize: 14,
  },
  balance: {
    color: COLORS.white,
    fontSize: 34,
    fontWeight: '800',
    marginTop: 6,
    fontVariant: ['tabular-nums'],
  },
  monthRow: {
    flexDirection: 'row',
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.12)',
  },
  monthItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  monthIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  monthLabel: {
    color: COLORS.onDarkMuted,
    fontSize: 11,
  },
  monthValue: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
    fontVariant: ['tabular-nums'],
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  action: {
    alignItems: 'center',
    width: '24%',
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: COLORS.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 8,
  },
  infoCard: {
    backgroundColor: COLORS.paleGreen,
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
  },
  infoTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.green,
  },
  overBudget: {
    color: COLORS.expense,
  },
  infoText: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 8,
  },
});
