// Categories and demo data for the app

export const EXPENSE_CATEGORIES = [
  { name: 'Food', icon: 'fast-food-outline' },
  { name: 'Transport', icon: 'bus-outline' },
  { name: 'Shopping', icon: 'bag-handle-outline' },
  { name: 'Bills', icon: 'receipt-outline' },
  { name: 'Health', icon: 'medkit-outline' },
  { name: 'Education', icon: 'school-outline' },
  { name: 'Entertainment', icon: 'game-controller-outline' },
  { name: 'Savings', icon: 'wallet-outline' },
  { name: 'Other', icon: 'ellipsis-horizontal-outline' },
];

export const INCOME_CATEGORIES = [
  { name: 'Salary', icon: 'briefcase-outline' },
  { name: 'Scholarship', icon: 'ribbon-outline' },
  { name: 'Freelance', icon: 'laptop-outline' },
  { name: 'Gift', icon: 'gift-outline' },
  { name: 'Other', icon: 'ellipsis-horizontal-outline' },
];

// Find the icon of a category by its name
export function getCategoryIcon(categoryName, type) {
  const list = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  const category = list.find((item) => item.name === categoryName);
  return category ? category.icon : 'pricetag-outline';
}

export const DEMO_EMAIL = 'demo@mail.com';
export const DEMO_PASSWORD = '123456';

// [days ago, type, amount, category, note]
const DEMO_ITEMS = [
  [0, 'expense', 3200, 'Food', 'Lunch with friends'],
  [1, 'expense', 450, 'Transport', 'Bus ride'],
  [2, 'income', 250000, 'Salary', 'Part-time job'],
  [3, 'expense', 12500, 'Shopping', 'Headphones'],
  [5, 'expense', 18000, 'Bills', 'Mobile and internet'],
  [7, 'income', 42000, 'Scholarship', 'Monthly scholarship'],
  [9, 'expense', 6800, 'Entertainment', 'Cinema'],
  [11, 'expense', 9400, 'Health', 'Pharmacy'],
  [14, 'expense', 24000, 'Food', 'Groceries'],
  [33, 'income', 250000, 'Salary', 'Part-time job'],
  [36, 'expense', 60000, 'Bills', 'Dorm rent'],
  [40, 'expense', 31000, 'Food', 'Groceries'],
  [45, 'expense', 15000, 'Education', 'Online course'],
  [64, 'income', 240000, 'Salary', 'Part-time job'],
  [66, 'income', 35000, 'Freelance', 'Logo design'],
  [70, 'expense', 95000, 'Shopping', 'Winter jacket'],
  [75, 'expense', 60000, 'Bills', 'Dorm rent'],
  [96, 'income', 240000, 'Salary', 'Part-time job'],
  [100, 'expense', 60000, 'Bills', 'Dorm rent'],
  [104, 'expense', 42000, 'Food', 'Groceries'],
  [127, 'income', 230000, 'Salary', 'Part-time job'],
  [131, 'expense', 120000, 'Entertainment', 'Weekend trip'],
  [158, 'income', 230000, 'Salary', 'Part-time job'],
  [162, 'expense', 88000, 'Shopping', 'Shoes'],
];

const ONE_DAY = 24 * 60 * 60 * 1000;

function createDemoTransactions() {
  return DEMO_ITEMS.map((item, index) => ({
    id: 'demo-' + index,
    type: item[1],
    amount: item[2],
    category: item[3],
    note: item[4],
    date: new Date(Date.now() - item[0] * ONE_DAY).toISOString(),
  }));
}

// Data for the demo account (used on the first launch)
export function createDemoData() {
  return {
    isLoggedIn: false,
    account: { name: 'Demo Student', email: DEMO_EMAIL, password: DEMO_PASSWORD, phone: '+7 700 123 45 67' },
    transactions: createDemoTransactions(),
    budget: 200000,
    goals: [
      { id: 'goal-1', title: 'New laptop', target: 450000, saved: 180000 },
      { id: 'goal-2', title: 'Summer trip', target: 300000, saved: 75000 },
    ],
    settings: { notifications: true, hideBalance: false },
  };
}

// Empty data for a newly registered user
export function createEmptyData() {
  return {
    isLoggedIn: false,
    account: { name: '', email: '', password: '', phone: '' },
    transactions: [],
    budget: 0,
    goals: [],
    settings: { notifications: true, hideBalance: false },
  };
}
