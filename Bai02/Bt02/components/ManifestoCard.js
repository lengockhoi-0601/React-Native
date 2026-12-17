
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import GeometricArt from './GeometricArt';
import { COLORS } from '../constants/theme';

export default function ManifestoCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.caption}>
        06 / PERSONAL MANIFESTO
      </Text>

      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>
            Stay{'\n'}curious.
          </Text>

          <Text style={[styles.title, { color: COLORS.red }]}>
            Keep{'\n'}creating.
          </Text>
        </View>

        <GeometricArt size={85} />
      </View>

      <View style={styles.divider} />

      <Text style={styles.description}>
        Luôn tò mò, không ngừng học hỏi và tạo ra
        những điều có giá trị.
      </Text>

      <Text style={styles.caption}>
        — KHOI LEARNING APP / MANIFESTO
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.yellow,
    padding: 20,
    marginTop: 24,
  },
  caption: {
    fontSize: 9,
    letterSpacing: 1,
    color: COLORS.black,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  title: {
    fontSize: 36,
    lineHeight: 39,
    fontWeight: '900',
    letterSpacing: -2,
    color: COLORS.black,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.black,
    marginBottom: 15,
  },
  description: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 15,
  },
});
