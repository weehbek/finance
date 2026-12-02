import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme';
import { formatMoney, getInitials, getTotals, isValidEmail } from '../helpers';
import ScreenLayout from '../components/ScreenLayout';
import SectionTitle from '../components/SectionTitle';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import MenuRow from '../components/MenuRow';

// Screen 14: Profile - user info, edit profile, links, log out
// params.edit = true opens the screen in edit mode (from Settings)
export default function ProfileScreen({ navigate, goBack, params, data, actions }) {
  const account = data.account;
  const [isEditing, setIsEditing] = useState(params.edit === true);
  const [name, setName] = useState(account.name);
  const [email, setEmail] = useState(account.email);
  const [phone, setPhone] = useState(account.phone);
  const [errors, setErrors] = useState({});

  const balance = getTotals(data.transactions).balance;

  function handleSave() {
    const newErrors = {};
    if (name.trim().length < 2) newErrors.name = 'Enter your name (at least 2 letters)';
    if (!isValidEmail(email)) newErrors.email = 'Enter a valid email, for example name@mail.com';
    if (phone.trim() !== '' && phone.replace(/\D/g, '').length < 10) newErrors.phone = 'Phone must have at least 10 digits';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    actions.updateProfile({ name: name.trim(), email: email.trim(), phone: phone.trim() });
    setIsEditing(false);
  }

  function handleCancel() {
    setName(account.name);
    setEmail(account.email);
    setPhone(account.phone);
    setErrors({});
    setIsEditing(false);
  }

  function handleLogout() {
    Alert.alert('Log out?', 'Your data stays saved on this phone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: actions.logout },
    ]);
  }

  const header = (
    <View style={styles.header}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{getInitials(account.name)}</Text>
      </View>
      <Text style={styles.name}>{account.name}</Text>
      <Text style={styles.email}>{account.email}</Text>
    </View>
  );

  return (
    <ScreenLayout title="Profile" onBack={goBack} rightIcon="settings-outline" onRightPress={() => navigate('Settings')} header={header}>
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{data.transactions.length}</Text>
          <Text style={styles.statLabel}>Transactions</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{data.goals.length}</Text>
          <Text style={styles.statLabel}>Goals</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue} adjustsFontSizeToFit numberOfLines={1}>{formatMoney(balance)}</Text>
          <Text style={styles.statLabel}>Balance</Text>
        </View>
      </View>

      <SectionTitle
        title="Personal info"
        actionText={isEditing ? null : 'Edit'}
        onActionPress={() => setIsEditing(true)}
      />

      {isEditing ? (
        <View>
          <AppInput label="Full name" icon="person-outline" value={name} onChangeText={setName} error={errors.name} />
          <AppInput
            label="Email"
            icon="mail-outline"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />
          <AppInput
            label="Phone"
            icon="call-outline"
            value={phone}
            onChangeText={setPhone}
            placeholder="+7 700 000 00 00"
            keyboardType="phone-pad"
            error={errors.phone}
          />
          <View style={styles.buttonsRow}>
            <AppButton title="Cancel" variant="light" onPress={handleCancel} style={styles.halfButton} />
            <AppButton title="Save" onPress={handleSave} style={styles.halfButton} />
          </View>
        </View>
      ) : (
        <View>
          <MenuRow icon="person-outline" title="Name" value={account.name} />
          <MenuRow icon="mail-outline" title="Email" value={account.email} />
          <MenuRow icon="call-outline" title="Phone" value={account.phone || 'Not added'} />
        </View>
      )}

      <SectionTitle title="More" />
      <MenuRow icon="flag-outline" title="Savings goals" onPress={() => navigate('Savings')} />
      <MenuRow icon="calculator-outline" title="Monthly budget" onPress={() => navigate('Budget')} />
      <MenuRow icon="settings-outline" title="Settings" onPress={() => navigate('Settings')} />
      <MenuRow icon="log-out-outline" title="Log out" danger onPress={handleLogout} />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginTop: 8,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: COLORS.deepGreen,
  },
  avatarText: {
    color: COLORS.darkGreen,
    fontSize: 26,
    fontWeight: '800',
  },
  name: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '800',
    marginTop: 12,
  },
  email: {
    color: COLORS.onDarkMuted,
    fontSize: 14,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.paleGreen,
    borderRadius: 20,
    paddingVertical: 16,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  statValue: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.text,
    fontVariant: ['tabular-nums'],
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfButton: {
    width: '48%',
  },
});
