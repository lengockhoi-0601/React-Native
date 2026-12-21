import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

export default function AcademicBackground({ children }) {
  return (
    <View style={styles.root}>
      <View style={styles.accent} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  accent: {
    height: 3,
    backgroundColor: COLORS.gold,
  },
});