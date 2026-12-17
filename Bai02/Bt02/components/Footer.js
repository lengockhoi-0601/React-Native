
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import GeometricArt from './GeometricArt';
import { COLORS, STUDENT } from '../constants/theme';

export default function Footer() {
  return (
    <View style={styles.container}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>
          KHOI LEARNING APP — 2026
        </Text>

        <Text style={styles.subtitle}>
          Designed & Developed by {STUDENT.name}
        </Text>

        <Text style={styles.subtitle}>
          {STUDENT.id} / React Native
        </Text>

        <Text style={styles.subtitle}>
          LearningApp — Bài tập 02
        </Text>
      </View>

      <GeometricArt size={32} variant="logo" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: COLORS.black,
    marginTop: 25,
    paddingVertical: 20,
  },
  title: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.black,
  },
  subtitle: {
    fontSize: 10,
    color: COLORS.gray,
    marginTop: 5,
  },
});
