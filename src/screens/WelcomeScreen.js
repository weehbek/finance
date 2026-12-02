import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import AppButton from '../components/AppButton';

// Heights of the small bars in the preview card (just a picture)
const PREVIEW_BARS = [40, 64, 34, 80, 52, 92, 60];

// Screen 1: Welcome
export default function WelcomeScreen({ navigate }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.logoRow}>
        <View style={styles.logo}>
          <Ionicons name="leaf" size={20} color={COLORS.darkGreen} />
        </View>
        <Text style={styles.logoText}>Finance Tracker</Text>
      </View>

      {/* Preview card: a small picture of the app */}
      <View style={styles.previewCard}>
        <Text style={styles.previewLabel}>Total balance</Text>
        <Text style={styles.previewAmount}>452 300 ₸</Text>
        <View style={styles.bars}>
          {PREVIEW_BARS.map((height, index) => (
            <View
              key={index}
              style={[styles.bar, { height: height }, index === 5 ? styles.barActive : null]}
            />
          ))}
        </View>
        <View style={styles.previewChip}>
          <Ionicons name="arrow-down" size={14} color={COLORS.income} />
          <Text style={styles.previewChipText}>+250 000 ₸ Salary</Text>
        </View>
      </View>

      <Text style={styles.title}>Every tenge{'\n'}in its place.</Text>
      <Text style={styles.subtitle}>
        Track income and expenses, plan a monthly budget and save money for your goals.
      </Text>

      <View style={styles.buttons}>
        <AppButton title="Log In" variant="light" onPress={() => navigate('Login')} />
        <AppButton
          title="Create an account"
          variant="outline"
          onPress={() => navigate('Register')}
          style={styles.secondButton}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.darkGreen,
  },
  content: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'space-between',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: COLORS.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  logoText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '700',
  },
  previewCard: {
    backgroundColor: COLORS.deepGreen,
    borderRadius: 28,
    padding: 22,
    marginTop: 32,
    marginBottom: 32,
  },
  previewLabel: {
    color: COLORS.onDarkMuted,
    fontSize: 14,
  },
  previewAmount: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: '800',
    marginTop: 4,
    fontVariant: ['tabular-nums'],
  },
  bars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 96,
    marginTop: 20,
  },
  bar: {
    width: '10%',
    borderRadius: 8,
    backgroundColor: 'rgba(220,242,227,0.25)',
  },
  barActive: {
    backgroundColor: COLORS.lightGreen,
  },
  previewChip: {
    position: 'absolute',
    top: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  previewChipText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },
  title: {
    color: COLORS.white,
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: COLORS.onDarkMuted,
    fontSize: 16,
    lineHeight: 23,
    marginTop: 12,
  },
  buttons: {
    marginTop: 32,
  },
  secondButton: {
    marginTop: 12,
  },
});
