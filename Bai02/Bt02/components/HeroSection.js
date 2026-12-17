
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import GeometricArt from './GeometricArt';
import { COLORS } from '../constants/theme';

export default function HeroSection() {
  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.caption}>
          VOL. 01 — THE LEARNING JOURNAL
        </Text>
        <Text style={styles.caption}>2026</Text>
      </View>

      <View style={styles.row}>
        <View style={styles.content}>
          <Text style={styles.title}>
            Make{'\n'}learning
          </Text>

          <Text style={[styles.title, { color: COLORS.red }]}>
            an art.
          </Text>

          <Text style={styles.description}>
            Xin chào, Khôi! Hôm nay là một cơ hội
            để tạo nên điều khác biệt.
          </Text>
        </View>

        <GeometricArt size={105} />
      </View>

      <View style={styles.palette}>
        {[COLORS.red, COLORS.blue, COLORS.yellow, COLORS.black]
          .map(color => (
            <View
              key={color}
              style={{ flex: 1, height: 5, backgroundColor: color }}
            />
          ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 22,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  caption: {
    fontSize: 9,
    letterSpacing: 0.6,
    color: COLORS.gray,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingRight: 8,
  },
  title: {
    fontSize: 38,
    lineHeight: 42,
    fontWeight: '900',
    letterSpacing: -2,
    color: COLORS.black,
  },
  description: {
    fontSize: 12,
    lineHeight: 19,
    color: COLORS.gray,
    marginTop: 12,
  },
  palette: {
    flexDirection: 'row',
    marginTop: 22,
  },
});
