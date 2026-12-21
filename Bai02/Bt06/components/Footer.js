import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, STUDENT } from '../constants/theme';

export default function Footer({ now }) {
  return (
    <View style={s.root}>
      <Text style={s.text}>
        ScheduleApp {STUDENT.version} · React Native & Expo
      </Text>

      <Text style={s.text}>
        © {now.getFullYear()} {STUDENT.name}
      </Text>
    </View>
  );
}

const s = StyleSheet.create({
  root: {
    alignItems: 'center',
    gap: 4,
    paddingTop: 18,
    paddingBottom: 5,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: 8,
  },
  text: {
    color: COLORS.textSecondary,
    fontSize: 11,
    textAlign: 'center',
  },
});