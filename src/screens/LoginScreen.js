import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../theme';
import { DEMO_EMAIL, DEMO_PASSWORD } from '../data';
import { isValidEmail } from '../helpers';
import ScreenLayout from '../components/ScreenLayout';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';

// Screen 2: Login (demo: checks the account saved on the phone)
export default function LoginScreen({ navigate, goBack, data, actions }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const isDemoAccount = data.account.email === DEMO_EMAIL;

  function handleLogin() {
    const newErrors = {};
    if (!isValidEmail(email)) newErrors.email = 'Enter a valid email, for example name@mail.com';
    if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const success = actions.login(email, password);
    if (!success) setErrors({ password: 'Wrong email or password' });
  }

  function fillDemoAccount() {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setErrors({});
  }

  return (
    <ScreenLayout
      onBack={goBack}
      header={
        <View style={styles.header}>
          <Text style={styles.heading}>Welcome back</Text>
          <Text style={styles.subheading}>Log in to see your balance and spending.</Text>
        </View>
      }
    >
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
        label="Password"
        icon="lock-closed-outline"
        value={password}
        onChangeText={setPassword}
        placeholder="At least 6 characters"
        secureTextEntry
        error={errors.password}
      />

      <TouchableOpacity style={styles.forgot} onPress={() => navigate('ForgotPassword')}>
        <Text style={styles.link}>Forgot password?</Text>
      </TouchableOpacity>

      <AppButton title="Log In" onPress={handleLogin} />

      {isDemoAccount ? (
        <TouchableOpacity style={styles.demoBox} onPress={fillDemoAccount}>
          <View style={styles.demoTextBox}>
            <Text style={styles.demoTitle}>Demo account</Text>
            <Text style={styles.demoText}>{DEMO_EMAIL} · {DEMO_PASSWORD}</Text>
          </View>
          <Text style={styles.link}>Fill in</Text>
        </TouchableOpacity>
      ) : null}

      <View style={styles.bottomRow}>
        <Text style={styles.bottomText}>No account yet? </Text>
        <TouchableOpacity onPress={() => navigate('Register')}>
          <Text style={styles.link}>Sign up</Text>
        </TouchableOpacity>
      </View>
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
  forgot: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  link: {
    color: COLORS.green,
    fontSize: 14,
    fontWeight: '700',
  },
  demoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.paleGreen,
    borderRadius: 18,
    padding: 16,
    marginTop: 20,
  },
  demoTextBox: {
    flex: 1,
  },
  demoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  demoText: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  bottomText: {
    color: COLORS.textMuted,
    fontSize: 14,
  },
});
