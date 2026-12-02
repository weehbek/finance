import { StyleSheet, View } from 'react-native';
import { COLORS } from '../theme';

// Simple horizontal progress bar. progress: number from 0 to 1
export default function ProgressBar({ progress, color = COLORS.green, trackColor = COLORS.lightGreen, height = 10 }) {
  const percent = Math.max(0, Math.min(progress, 1)) * 100;

  return (
    <View style={[styles.track, { height, borderRadius: height / 2, backgroundColor: trackColor }]}>
      <View style={{ width: percent + '%', height, borderRadius: height / 2, backgroundColor: color }} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    overflow: 'hidden',
  },
});
