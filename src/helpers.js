// Small helper functions used by many screens

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// 1250000 -> "1 250 000 ₸"
export function formatMoney(amount) {
  const rounded = Math.round(Math.abs(amount));
  const withSpaces = String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (amount < 0 ? '-' : '') + withSpaces + ' ₸';
}

// ISO date -> "30 Nov 2026"
export function formatDate(isoDate) {
  const date = new Date(isoDate);
  return date.getDate() + ' ' + MONTHS[date.getMonth()] + ' ' + date.getFullYear();
}

// ISO date -> "14:05"
export function formatTime(isoDate) {
  const date = new Date(isoDate);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return hours + ':' + minutes;
}

// "12 500" or "12,5" -> number (NaN if the text is not a number)
export function parseAmount(text) {
  const cleanText = text.replace(/\s/g, '').replace(',', '.');
  if (cleanText === '') return NaN;
  return Number(cleanText);
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function createId() {
  return Date.now().toString() + Math.random().toString(16).slice(2, 6);
}

// "Demo Student" -> "DS"
export function getInitials(name) {
  const words = name.trim().split(' ').filter((word) => word.length > 0);
  if (words.length === 0) return '?';
  return words.slice(0, 2).map((word) => word[0].toUpperCase()).join('');
}

export function isThisMonth(isoDate) {
  const date = new Date(isoDate);
  const now = new Date();
  return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
}

// Sum of incomes, sum of expenses and the balance
export function getTotals(transactions) {
  let income = 0;
  let expense = 0;
  transactions.forEach((item) => {
    if (item.type === 'income') income += item.amount;
    else expense += item.amount;
  });
  return { income, expense, balance: income - expense };
}

export function getThisMonthTransactions(transactions) {
  return transactions.filter((item) => isThisMonth(item.date));
}

// Newest transactions first
export function sortByDate(transactions) {
  return [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
}

// Expenses grouped by category, biggest first: [{ name, total, count }]
export function getExpensesByCategory(transactions) {
  const groups = {};
  transactions.forEach((item) => {
    if (item.type !== 'expense') return;
    if (!groups[item.category]) {
      groups[item.category] = { name: item.category, total: 0, count: 0 };
    }
    groups[item.category].total += item.amount;
    groups[item.category].count += 1;
  });
  return Object.values(groups).sort((a, b) => b.total - a.total);
}

// Income and expense for each of the last N months (for the bar chart)
export function getMonthlyHistory(transactions, monthCount) {
  const now = new Date();
  const result = [];
  for (let i = monthCount - 1; i >= 0; i--) {
    const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthItems = transactions.filter((item) => {
      const date = new Date(item.date);
      return date.getMonth() === monthDate.getMonth() && date.getFullYear() === monthDate.getFullYear();
    });
    const totals = getTotals(monthItems);
    result.push({ label: MONTHS[monthDate.getMonth()], income: totals.income, expense: totals.expense });
  }
  return result;
}
