import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

const LEFT_TABS = [
  { screen: 'Home', label: 'Home', icon: 'home' },
  { screen: 'Transactions', label: 'History', icon: 'receipt' },
];
const RIGHT_TABS = [
  { screen: 'Statistics', label: 'Stats', icon: 'pie-chart' },
  { screen: 'Profile', label: 'Profile', icon: 'person' },
];

// Bottom navigation: 4 tabs + a big "+" button in the middle
export default function TabBar({ activeScreen, onTabPress, onAddPress }) {
  function renderTab(tab) {
    const isActive = tab.screen === activeScreen;
    return (
      <TouchableOpacity key={tab.screen} style={styles.tab} onPress={() => onTabPress(tab.screen)}>
        <View style={[styles.iconPill, isActive ? styles.iconPillActive : null]}>
          <Ionicons
            name={isActive ? tab.icon : tab.icon + '-outline'}
            size={21}
            color={isActive ? COLORS.darkGreen : COLORS.textMuted}
          />
        </View>
        <Text style={[styles.label, isActive ? styles.labelActive : null]}>{tab.label}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.bar}>
      {LEFT_TABS.map(renderTab)}
      <View style={styles.tab}>
        <TouchableOpacity style={styles.addButton} onPress={onAddPress} activeOpacity={0.85}>
          <Ionicons name="add" size={30} color={COLORS.white} />
        </TouchableOpacity>
      </View>
      {RIGHT_TABS.map(renderTab)}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 8,
    paddingBottom: 6,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
  },
  iconPill: {
    width: 52,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPillActive: {
    backgroundColor: COLORS.lightGreen,
  },
  label: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 3,
    fontWeight: '500',
  },
  labelActive: {
    color: COLORS.darkGreen,
    fontWeight: '700',
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.darkGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -26,
    borderWidth: 4,
    borderColor: COLORS.white,
    shadowColor: COLORS.darkGreen,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
});
