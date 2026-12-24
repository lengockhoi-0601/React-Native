import React, { useEffect, useRef, useState } from 'react';
import { Animated, View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

const SIZE = 106;
const RADIUS = 44;
const LENGTH = 2 * Math.PI * RADIUS;

export default function ProgressRing({ percentage, theme }) {
  const animated = useRef(new Animated.Value(percentage)).current;
  const [value, setValue] = useState(percentage);

  useEffect(() => {
    const id = animated.addListener(({ value: n }) => setValue(n));
    return () => animated.removeListener(id);
  }, [animated]);

  useEffect(() => {
    const a = Animated.timing(animated, { toValue: percentage, duration: 400, useNativeDriver: false });
    a.start();
    return () => a.stop();
  }, [percentage, animated]);

  const n = Math.min(100, Math.max(0, value));
  return (
    <View style={styles.ring} accessible accessibilityLabel={'Hoàn thiện ' + percentage + ' phần trăm'}>
      <Svg width={SIZE} height={SIZE} viewBox="0 0 106 106">
        <Circle cx="53" cy="53" r={RADIUS} stroke={theme.border} strokeWidth={8} fill="none" />
        {n > 0 && <Circle cx="53" cy="53" r={RADIUS} stroke={theme.primary} strokeWidth={8} fill="none"
          strokeLinecap="round" strokeDasharray={[LENGTH, LENGTH]} strokeDashoffset={LENGTH * (1 - n / 100)}
          rotation={-90} origin="53, 53" />}
      </Svg>
      <View pointerEvents="none" style={styles.center}>
        <Text style={[styles.number, { color: theme.primary }]}>{Math.round(n)}%</Text>
        <Text style={{ color: theme.muted, fontSize: 10 }}>Hồ sơ</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  ring: { width: SIZE, height: SIZE, alignItems: 'center', justifyContent: 'center' },
  center: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  number: { fontSize: 24, fontWeight: '900', letterSpacing: -1 },
});