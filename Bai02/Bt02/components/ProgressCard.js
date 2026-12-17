
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { COLORS } from '../constants/theme';

export default function ProgressCard({ progress }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  return (
    <View style={styles.card}>
      <Text style={styles.caption}>
        02 / OVERALL PROGRESS
      </Text>

      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.value}>{progress}%</Text>
          <Text style={styles.label}>Tiến độ trung bình</Text>
          <Text style={styles.message}>
            Small steps. Real progress.
          </Text>
        </View>

        <Svg width={110} height={110} viewBox="0 0 110 110">
          <Circle
            cx="55"
            cy="55"
            r={radius}
            stroke={COLORS.line}
            strokeWidth="20"
            fill="none"
          />

          <Circle
            cx="55"
            cy="55"
            r={radius}
            stroke={COLORS.blue}
            strokeWidth="20"
            fill="none"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={
              circumference * (1 - progress / 100)
            }
            rotation={-90}
            originX={55}
            originY={55}
          />

          <Circle
            cx="55"
            cy="55"
            r="12"
            fill={COLORS.yellow}
          />
        </Svg>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.black,
    marginTop: 8,
  },
  caption: {
    fontSize: 10,
    letterSpacing: 1,
    color: COLORS.gray,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },
  value: {
    fontSize: 48,
    fontWeight: '900',
    color: COLORS.black,
    letterSpacing: -2,
  },
  label: {
    fontSize: 12,
    color: COLORS.gray,
  },
  message: {
    fontSize: 10,
    color: COLORS.blue,
    marginTop: 10,
  },
});
