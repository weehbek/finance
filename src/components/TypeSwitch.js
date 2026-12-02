import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../theme';

// Two-button switch: "Expense" / "Income"
export default function TypeSwitch({ activeType, onChange }) {
  const options = [
    { type: 'expense', label: 'Expense' },
    { type: 'income', label: 'Income' },
  ];

  return (
    <View style={styles.container}>
      {options.map((option) => {
        const isActive = option.type === activeType;
        return (
          <TouchableOpacity
            key={option.type}
            style={[styles.option, isActive ? styles.optionActive : null]}
            onPress={() => onChange(option.type)}
          >
            <Text style={[styles.text, isActive ? styles.textActive : null]}>{option.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 24,
    padding: 4,
    marginTop: 16,
  },
  option: {
    flex: 1,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionActive: {
    backgroundColor: COLORS.lightGreen,
  },
  text: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.onDarkMuted,
  },
  textActive: {
    color: COLORS.darkGreen,
    fontWeight: '700',
  },
});
