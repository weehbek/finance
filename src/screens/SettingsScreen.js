import { Alert, StyleSheet, Switch, Text } from 'react-native';
import { COLORS } from '../theme';
import ScreenLayout from '../components/ScreenLayout';
import SectionTitle from '../components/SectionTitle';
import MenuRow from '../components/MenuRow';

// Screen 15: Settings - app preferences and data management
export default function SettingsScreen({ navigate, goBack, data, actions }) {
  const settings = data.settings;

  function handleClearTransactions() {
    Alert.alert('Delete all transactions?', 'Your balance will become 0 ₸. This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: actions.clearTransactions },
    ]);
  }

  function handleResetDemo() {
    Alert.alert('Restore demo data?', 'Your account and data will be replaced by the demo account.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Restore', style: 'destructive', onPress: actions.resetDemoData },
    ]);
  }

  // Green switch used in two rows
  function renderSwitch(value, onChange) {
    return (
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: COLORS.border, true: COLORS.green }}
        thumbColor={COLORS.white}
      />
    );
  }

  return (
    <ScreenLayout title="Settings" onBack={goBack}>
      <SectionTitle title="Preferences" />
      <MenuRow
        icon="notifications-outline"
        title="Notifications"
        right={renderSwitch(settings.notifications, (value) => actions.updateSettings({ notifications: value }))}
      />
      <MenuRow
        icon="eye-off-outline"
        title="Hide balance on Home"
        right={renderSwitch(settings.hideBalance, (value) => actions.updateSettings({ hideBalance: value }))}
      />
      <MenuRow icon="cash-outline" title="Currency" value="Tenge (₸)" />
      <MenuRow icon="language-outline" title="Language" value="English" />

      <SectionTitle title="Account" />
      <MenuRow icon="person-outline" title="Edit profile" onPress={() => navigate('Profile', { edit: true })} />
      <MenuRow icon="key-outline" title="Change password" onPress={() => navigate('ForgotPassword')} />
      <MenuRow icon="calculator-outline" title="Monthly budget" onPress={() => navigate('Budget')} />
      <MenuRow icon="grid-outline" title="Categories" onPress={() => navigate('Categories')} />

      <SectionTitle title="Data" />
      <MenuRow icon="trash-outline" title="Delete all transactions" danger onPress={handleClearTransactions} />
      <MenuRow icon="refresh-outline" title="Restore demo data" danger onPress={handleResetDemo} />
      <MenuRow icon="log-out-outline" title="Log out" danger onPress={actions.logout} />

      <Text style={styles.version}>Finance Tracker · version 1.0.0{'\n'}Data is stored only on this phone.</Text>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  version: {
    textAlign: 'center',
    color: COLORS.textMuted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 28,
  },
});
