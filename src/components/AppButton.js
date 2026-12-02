import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

// Rounded button. variant: 'primary' | 'light' | 'danger' | 'outline'
export default function AppButton({ title, onPress, variant = 'primary', icon, style }) {
  const textStyle = styles[variant + 'Text'];

  return (
    <TouchableOpacity style={[styles.button, styles[variant], style]} onPress={onPress} activeOpacity={0.8}>
      {icon ? <Ionicons name={icon} size={18} color={textStyle.color} style={styles.icon} /> : null}
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 54,
    borderRadius: 27,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  icon: {
    marginRight: 8,
  },
  text: {
    fontSize: 16,
    fontWeight: '700',
  },
  primary: {
    backgroundColor: COLORS.darkGreen,
  },
  primaryText: {
    color: COLORS.white,
  },
  light: {
    backgroundColor: COLORS.lightGreen,
  },
  lightText: {
    color: COLORS.darkGreen,
  },
  danger: {
    backgroundColor: COLORS.expenseLight,
  },
  dangerText: {
    color: COLORS.expense,
  },
  outline: {
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  outlineText: {
    color: COLORS.white,
  },
});
