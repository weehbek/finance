import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

// A row with an icon, a title and an arrow (used in Profile and Settings).
// "right" can replace the arrow with any element, for example a Switch.
export default function MenuRow({ icon, title, value, onPress, right, danger }) {
  const color = danger ? COLORS.expense : COLORS.darkGreen;

  return (
    <TouchableOpacity style={styles.row} onPress={onPress} disabled={!onPress} activeOpacity={0.7}>
      <View style={[styles.iconBox, danger ? styles.iconBoxDanger : null]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>
      <Text style={[styles.title, danger ? styles.titleDanger : null]}>{title}</Text>
      {value ? <Text style={styles.value}>{value}</Text> : null}
      {right ? right : onPress ? <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} /> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 60,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: COLORS.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  iconBoxDanger: {
    backgroundColor: COLORS.expenseLight,
  },
  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  titleDanger: {
    color: COLORS.expense,
  },
  value: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginRight: 8,
  },
});
