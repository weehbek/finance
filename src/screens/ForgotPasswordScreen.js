import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { isValidEmail } from '../helpers';
import ScreenLayout from '../components/ScreenLayout';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';

// Screen 4: Forgot Password (demo: no real email is sent, the new password is saved at once)
export default function ForgotPasswordScreen({ goBack, actions }) {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isDone, setIsDone] = useState(false);

  function handleReset() {
    const newErrors = {};
    if (!isValidEmail(email)) newErrors.email = 'Enter a valid email, for example name@mail.com';
    if (newPassword.length < 6) newErrors.newPassword = 'Password must be at least 6 characters';
    if (confirmPassword !== newPassword) newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const success = actions.resetPassword(email, newPassword);
    if (success) setIsDone(true);
    else setErrors({ email: 'No account with this email on this phone' });
  }

  return (
    <ScreenLayout
      onBack={goBack}
      header={
        <View style={styles.header}>
          <Text style={styles.heading}>Reset password</Text>
          <Text style={styles.subheading}>Enter your email and choose a new password.</Text>
        </View>
      }
    >
      {isDone ? (
        <View style={styles.success}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark" size={34} color={COLORS.white} />
          </View>
          <Text style={styles.successTitle}>Password changed</Text>
          <Text style={styles.successText}>You can now log in with your new password.</Text>
          <AppButton title="Back to Log In" onPress={goBack} style={styles.fullWidth} />
        </View>
      ) : (
        <View>
          <View style={styles.note}>
            <Ionicons name="information-circle-outline" size={20} color={COLORS.green} />
            <Text style={styles.noteText}>Demo mode: the password is changed on this phone, no email is sent.</Text>
          </View>

          <AppInput
            label="Email"
            icon="mail-outline"
            value={email}
            onChangeText={setEmail}
            placeholder="name@mail.com"
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />
          <AppInput
            label="New password"
            icon="lock-closed-outline"
            value={newPassword}
            onChangeText={setNewPassword}
            placeholder="At least 6 characters"
            secureTextEntry
            error={errors.newPassword}
          />
          <AppInput
            label="Confirm new password"
            icon="lock-closed-outline"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Repeat the password"
            secureTextEntry
            error={errors.confirmPassword}
          />
          <AppButton title="Reset password" onPress={handleReset} style={styles.button} />
        </View>
      )}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: 20,
  },
  heading: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: '800',
  },
  subheading: {
    color: COLORS.onDarkMuted,
    fontSize: 15,
    marginTop: 6,
  },
  note: {
    flexDirection: 'row',
    backgroundColor: COLORS.paleGreen,
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
  },
  noteText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.textMuted,
    marginLeft: 10,
  },
  button: {
    marginTop: 8,
  },
  success: {
    alignItems: 'center',
    paddingTop: 24,
  },
  successIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.green,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
  },
  successText: {
    fontSize: 15,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 28,
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
});
