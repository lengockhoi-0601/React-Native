
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { Feather } from '@expo/vector-icons';

import {
  COLORS,
  formatDate,
  formatTime,
} from '../constants/theme';

export default function TimestampCard({
  label,
  value,
  icon,
  color,
}) {
  return (
    <View style={styles.card}>
      <Feather
        name={icon}
        size={23}
        color={color}
      />

      <Text style={styles.label}>
        {label}
      </Text>

      <Text style={[styles.time, { color }]}>
        {formatTime(value)}
      </Text>

      <Text style={styles.date}>
        {formatDate(value)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 0,
    minHeight: 130,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 15,
  },
  label: {
    color: COLORS.muted,
    fontSize: 10,
    letterSpacing: 0.7,
    marginTop: 14,
  },
  time: {
    fontSize: 22,
    fontWeight: '800',
    marginTop: 8,
    fontVariant: ['tabular-nums'],
  },
  date: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },
});
