import { useEffect, useState } from 'react';
import { ActivityIndicator, BackHandler, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { COLORS } from './src/theme';
import { createDemoData, createEmptyData } from './src/data';
import { loadAppData, saveAppData } from './src/storage';
import { createId } from './src/helpers';
import TabBar from './src/components/TabBar';

import WelcomeScreen from './src/screens/WelcomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
import HomeScreen from './src/screens/HomeScreen';
import TransactionsScreen from './src/screens/TransactionsScreen';
import TransactionDetailsScreen from './src/screens/TransactionDetailsScreen';
import AddIncomeScreen from './src/screens/AddIncomeScreen';
import AddExpenseScreen from './src/screens/AddExpenseScreen';
import StatisticsScreen from './src/screens/StatisticsScreen';
import BudgetScreen from './src/screens/BudgetScreen';
import CategoriesScreen from './src/screens/CategoriesScreen';
import SavingsScreen from './src/screens/SavingsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SettingsScreen from './src/screens/SettingsScreen';

// All 15 screens. The key is the screen name used in navigate('...')
const SCREENS = {
  Welcome: WelcomeScreen,
  Login: LoginScreen,
  Register: RegisterScreen,
  ForgotPassword: ForgotPasswordScreen,
  Home: HomeScreen,
  Transactions: TransactionsScreen,
  TransactionDetails: TransactionDetailsScreen,
  AddIncome: AddIncomeScreen,
  AddExpense: AddExpenseScreen,
  Statistics: StatisticsScreen,
  Budget: BudgetScreen,
  Categories: CategoriesScreen,
  Savings: SavingsScreen,
  Profile: ProfileScreen,
  Settings: SettingsScreen,
};

// Screens that show the bottom navigation bar
const TAB_SCREENS = ['Home', 'Transactions', 'Statistics', 'Profile'];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(createDemoData()); // all app data
  const [screen, setScreen] = useState('Welcome'); // current screen name
  const [params, setParams] = useState({}); // extra info for the screen (for example transaction id)
  const [history, setHistory] = useState([]); // previous screens, used by "Back"

  // 1. Load saved data once, when the app starts
  useEffect(() => {
    async function loadData() {
      const savedData = await loadAppData();
      if (savedData) {
        setData(savedData);
        if (savedData.isLoggedIn) setScreen('Home');
      }
      setIsLoading(false);
    }
    loadData();
  }, []);

  // 2. Save data to AsyncStorage every time it changes
  useEffect(() => {
    if (!isLoading) saveAppData(data);
  }, [data, isLoading]);

  // 3. Android "back" button goes to the previous screen
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (history.length === 0) return false; // close the app
      goBack();
      return true;
    });
    return () => subscription.remove();
  }, [history]);

  // ---------- Navigation ----------

  // Open a new screen and remember the current one
  function navigate(screenName, screenParams = {}) {
    setHistory([...history, { screen: screen, params: params }]);
    setScreen(screenName);
    setParams(screenParams);
  }

  // Return to the previous screen
  function goBack() {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory(history.slice(0, -1));
    setScreen(previous.screen);
    setParams(previous.params);
  }

  // Replace the current screen without adding it to history
  function replace(screenName, screenParams = {}) {
    setScreen(screenName);
    setParams(screenParams);
  }

  // Open a screen and forget all history (after login / logout)
  function resetTo(screenName) {
    setHistory([]);
    setScreen(screenName);
    setParams({});
  }

  // Bottom tab press: "Back" from any tab leads to Home
  function openTab(screenName) {
    if (screenName === 'Home') {
      resetTo('Home');
      return;
    }
    setHistory([{ screen: 'Home', params: {} }]);
    setScreen(screenName);
    setParams({});
  }

  // ---------- Data actions ----------

  // Change some fields of the data. AsyncStorage is updated by effect #2
  function updateData(changes) {
    setData((oldData) => ({ ...oldData, ...changes }));
  }

  const actions = {
    // Demo login: compare with the account saved on this phone
    login(email, password) {
      const account = data.account;
      const isCorrect =
        account.email.toLowerCase() === email.trim().toLowerCase() && account.password === password;
      if (isCorrect) {
        updateData({ isLoggedIn: true });
        resetTo('Home');
      }
      return isCorrect;
    },

    // A new account starts with empty data
    register(name, email, password) {
      setData({
        ...createEmptyData(),
        account: { name: name.trim(), email: email.trim(), password: password, phone: '' },
        isLoggedIn: true,
      });
      resetTo('Home');
    },

    resetPassword(email, newPassword) {
      if (data.account.email.toLowerCase() !== email.trim().toLowerCase()) return false;
      updateData({ account: { ...data.account, password: newPassword } });
      return true;
    },

    logout() {
      updateData({ isLoggedIn: false });
      resetTo('Welcome');
    },

    addTransaction(transaction) {
      const newTransaction = { id: createId(), date: new Date().toISOString(), ...transaction };
      updateData({ transactions: [newTransaction, ...data.transactions] });
    },

    deleteTransaction(id) {
      updateData({ transactions: data.transactions.filter((item) => item.id !== id) });
    },

    clearTransactions() {
      updateData({ transactions: [] });
    },

    setBudget(amount) {
      updateData({ budget: amount });
    },

    addGoal(title, target) {
      const newGoal = { id: createId(), title: title, target: target, saved: 0 };
      updateData({ goals: [...data.goals, newGoal] });
    },

    // Money for a goal is taken from the balance (saved as a "Savings" expense)
    addToGoal(goalId, amount) {
      const goal = data.goals.find((item) => item.id === goalId);
      const updatedGoals = data.goals.map((item) =>
        item.id === goalId ? { ...item, saved: item.saved + amount } : item
      );
      const savingTransaction = {
        id: createId(),
        type: 'expense',
        amount: amount,
        category: 'Savings',
        note: 'Saved for ' + goal.title,
        date: new Date().toISOString(),
      };
      updateData({ goals: updatedGoals, transactions: [savingTransaction, ...data.transactions] });
    },

    deleteGoal(goalId) {
      updateData({ goals: data.goals.filter((item) => item.id !== goalId) });
    },

    updateProfile(newInfo) {
      updateData({ account: { ...data.account, ...newInfo } });
    },

    updateSettings(newSettings) {
      updateData({ settings: { ...data.settings, ...newSettings } });
    },

    // Bring back the demo account and demo transactions
    resetDemoData() {
      setData(createDemoData());
      resetTo('Welcome');
    },
  };

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={COLORS.white} />
      </View>
    );
  }

  const CurrentScreen = SCREENS[screen];
  const showTabs = TAB_SCREENS.includes(screen);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <SafeAreaView style={styles.top} edges={['top']}>
        <CurrentScreen
          key={screen + history.length}
          navigate={navigate}
          goBack={goBack}
          replace={replace}
          params={params}
          data={data}
          actions={actions}
        />
      </SafeAreaView>

      <SafeAreaView
        edges={['bottom']}
        style={{ backgroundColor: screen === 'Welcome' ? COLORS.darkGreen : COLORS.white }}
      >
        {showTabs ? (
          <TabBar activeScreen={screen} onTabPress={openTab} onAddPress={() => navigate('AddExpense')} />
        ) : null}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: COLORS.darkGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  top: {
    flex: 1,
    backgroundColor: COLORS.darkGreen,
  },
});
