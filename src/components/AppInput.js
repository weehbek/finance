import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

// Text field with a label, an optional icon and an error message.
// For passwords it shows an "eye" button to show / hide the text.
export default function AppInput({ label, icon, error, secureTextEntry, ...inputProps }) {
  const [isHidden, setIsHidden] = useState(true);

  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View style={[styles.box, error ? styles.boxError : null]}>
        {icon ? <Ionicons name={icon} size={18} color={COLORS.textMuted} style={styles.icon} /> : null}
        <TextInput
          style={styles.input}
          placeholderTextColor={COLORS.placeholder}
          secureTextEntry={secureTextEntry && isHidden}
          {...inputProps}
        />
        {secureTextEntry ? (
          <TouchableOpacity onPress={() => setIsHidden(!isHidden)}>
            <Ionicons name={isHidden ? 'eye-outline' : 'eye-off-outline'} size={20} color={COLORS.textMuted} />
          </TouchableOpacity>
        ) : null}
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderRadius: 16,
    paddingHorizontal: 16,
    backgroundColor: COLORS.paleGreen,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  boxError: {
    borderColor: COLORS.expense,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
  },
  error: {
    color: COLORS.expense,
    fontSize: 13,
    marginTop: 6,
  },
});
