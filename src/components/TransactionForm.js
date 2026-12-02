import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../data';
import { formatMoney, parseAmount } from '../helpers';
import AppInput from './AppInput';
import AppButton from './AppButton';

// Form used by "Add Income" and "Add Expense" screens.
// type: 'income' or 'expense'. onSave receives the new transaction.
export default function TransactionForm({ type, balance, onSave }) {
  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const [amountText, setAmountText] = useState('');
  const [category, setCategory] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState({});

  function handleSave() {
    const amount = parseAmount(amountText);
    const newErrors = {};

    // Check the entered data
    if (amountText.trim() === '') {
      newErrors.amount = 'Enter an amount';
    } else if (isNaN(amount) || amount <= 0) {
      newErrors.amount = 'Amount must be a number greater than 0';
    } else if (amount > 100000000) {
      newErrors.amount = 'Amount is too large';
    } else if (type === 'expense' && amount > balance) {
      newErrors.amount = 'Not enough money. Your balance is ' + formatMoney(balance);
    }
    if (category === '') {
      newErrors.category = 'Choose a category';
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return; // stop if there are errors

    onSave({ type: type, amount: amount, category: category, note: note.trim() });
  }

  return (
    <View>
      <Text style={styles.label}>Amount</Text>
      <View style={[styles.amountBox, errors.amount ? styles.amountBoxError : null]}>
        <TextInput
          style={styles.amountInput}
          value={amountText}
          onChangeText={setAmountText}
          placeholder="0"
          placeholderTextColor={COLORS.placeholder}
          keyboardType="decimal-pad"
          maxLength={12}
        />
        <Text style={styles.currency}>₸</Text>
      </View>
      {errors.amount ? <Text style={styles.error}>{errors.amount}</Text> : null}

      <Text style={[styles.label, styles.categoryLabel]}>Category</Text>
      <View style={styles.grid}>
        {categories.map((item, index) => {
          const isSelected = item.name === category;
          const isLastInRow = index % 3 === 2; // 3 items in a row
          return (
            <TouchableOpacity
              key={item.name}
              style={[
                styles.categoryItem,
                isLastInRow ? null : styles.categorySpace,
                isSelected ? styles.categorySelected : null,
              ]}
              onPress={() => setCategory(item.name)}
            >
              <Ionicons name={item.icon} size={22} color={isSelected ? COLORS.white : COLORS.darkGreen} />
              <Text style={[styles.categoryText, isSelected ? styles.categoryTextSelected : null]} numberOfLines={1}>
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {errors.category ? <Text style={styles.error}>{errors.category}</Text> : null}

      <View style={styles.noteWrapper}>
        <AppInput
          label="Note (optional)"
          icon="create-outline"
          value={note}
          onChangeText={setNote}
          placeholder={type === 'income' ? 'e.g. Part-time job' : 'e.g. Lunch with friends'}
          maxLength={40}
        />
      </View>

      <AppButton title={type === 'income' ? 'Save income' : 'Save expense'} icon="checkmark" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  categoryLabel: {
    marginTop: 20,
  },
  amountBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 72,
    borderRadius: 20,
    paddingHorizontal: 20,
    backgroundColor: COLORS.paleGreen,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  amountBoxError: {
    borderColor: COLORS.expense,
  },
  amountInput: {
    flex: 1,
    minWidth: 0,
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.text,
  },
  currency: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.green,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  categorySpace: {
    marginRight: '2.75%',
  },
  categoryItem: {
    width: '31.5%',
    height: 76,
    borderRadius: 18,
    backgroundColor: COLORS.paleGreen,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  categorySelected: {
    backgroundColor: COLORS.darkGreen,
    borderColor: COLORS.darkGreen,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 6,
  },
  categoryTextSelected: {
    color: COLORS.white,
  },
  error: {
    color: COLORS.expense,
    fontSize: 13,
    marginTop: 6,
  },
  noteWrapper: {
    marginTop: 14,
    marginBottom: 8,
  },
});
