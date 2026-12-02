import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

// Common layout for screens: dark green header on top + white rounded sheet with content.
// title / onBack / rightIcon are optional. "header" is extra content inside the green part.
export default function ScreenLayout({ title, onBack, rightIcon, onRightPress, header, children }) {
  const showTopRow = title || onBack || rightIcon;

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}>
        {showTopRow ? (
          <View style={styles.topRow}>
            {onBack ? (
              <TouchableOpacity style={styles.iconButton} onPress={onBack}>
                <Ionicons name="chevron-back" size={22} color={COLORS.white} />
              </TouchableOpacity>
            ) : (
              <View style={styles.iconPlaceholder} />
            )}

            <Text style={styles.title} numberOfLines={1}>{title}</Text>

            {rightIcon ? (
              <TouchableOpacity style={styles.iconButton} onPress={onRightPress}>
                <Ionicons name={rightIcon} size={20} color={COLORS.white} />
              </TouchableOpacity>
            ) : (
              <View style={styles.iconPlaceholder} />
            )}
          </View>
        ) : null}
        {header}
      </View>

      <View style={styles.sheet}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.darkGreen,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPlaceholder: {
    width: 40,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '700',
    marginHorizontal: 8,
  },
  sheet: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: 'hidden',
  },
  content: {
    padding: 20,
    paddingTop: 28,
    paddingBottom: 40,
  },
});
