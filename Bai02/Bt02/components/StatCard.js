
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '../constants/theme';

export default function StatCard({
  title,
  subtitle,
  value,
  color,
  icon,
  wide = false,
}) {
  const foreground =
    color === COLORS.yellow ? COLORS.black : COLORS.white;

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: color },
        wide ? styles.wide : styles.small,
      ]}
    >
      <View style={styles.row}>
        <Text style={[styles.caption, { color: foreground }]}>
          {subtitle}
        </Text>

        <Ionicons name={icon} size={21} color={foreground} />
      </View>

      <Text style={[styles.value, { color: foreground }]}>
        {String(value).padStart(2, '0')}
      </Text>

      <Text style={[styles.label, { color: foreground }]}>
        {title}
      </Text>

      <View style={styles.decorations}>
        {[0, 1, 2, 3, 4].map(i => (
          <View
            key={i}
            style={{
              flex: 1,
              height: 16,
              marginRight: 4,
              backgroundColor: foreground,
              opacity: i < 3 ? 1 : 0.3,
              borderRadius: wide ? 10 : 0,
            }}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    minHeight: 150,
    marginBottom: 10,
  },
  small: {
    flex: 1,
  },
  wide: {
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  caption: {
    fontSize: 9,
    letterSpacing: 0.5,
    flexShrink: 1,
  },
  value: {
    fontSize: 44,
    fontWeight: '900',
    marginTop: 12,
    letterSpacing: -2,
  },
  label: {
    fontSize: 12,
    marginBottom: 15,
  },
  decorations: {
    flexDirection: 'row',
  },
});
