import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../theme';
import { isValidEmail } from '../helpers';
import ScreenLayout from '../components/ScreenLayout';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';

// Screen 3: Register (demo: the account is saved only on this phone)
export default function RegisterScreen({ navigate, goBack, actions }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});

  function handleRegister() {
    const newErrors = {};
    if (name.trim().length < 2) newErrors.name = 'Enter your name (at least 2 letters)';
    if (!isValidEmail(email)) newErrors.email = 'Enter a valid email, for example name@mail.com';
    if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (confirmPassword !== password) newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    actions.register(name, email, password);
  }

  return (
    <ScreenLayout
      onBack={goBack}
      header={
        <View style={styles.header}>
          <Text style={styles.heading}>Create account</Text>
          <Text style={styles.subheading}>Start tracking your money in one minute.</Text>
        </View>
      }
    >
      <AppInput
        label="Full name"
        icon="person-outline"
        value={name}
        onChangeText={setName}
        placeholder="Your name"
        error={errors.name}
      />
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
      <AppInput
        label="Confirm password"
        icon="lock-closed-outline"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        placeholder="Repeat the password"
        secureTextEntry
        error={errors.confirmPassword}
      />

      <AppButton title="Sign Up" onPress={handleRegister} style={styles.button} />

      <View style={styles.bottomRow}>
        <Text style={styles.bottomText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigate('Login')}>
          <Text style={styles.link}>Log in</Text>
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
  button: {
    marginTop: 8,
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
  link: {
    color: COLORS.green,
    fontSize: 14,
    fontWeight: '700',
  },
});
