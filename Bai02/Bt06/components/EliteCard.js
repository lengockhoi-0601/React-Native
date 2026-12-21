import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS, SHADOW } from '../constants/theme';

export default function EliteCard({
  children,
  style,
  contentStyle,
}) {
  return (
    <View style={[styles.card, style]}>
      <View style={[styles.content, contentStyle]}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    ...SHADOW,
  },
  content: {
    padding: 16,
  },
});