
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TextStats({ text, theme }) {
  const characters = Array.from(text).length;
  const words = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  const lines = text.length
    ? text.split(/\r\n|\r|\n/).length
    : 0;

  const stats = [
    { label: 'Ký tự', value: characters },
    { label: 'Số từ', value: words },
    { label: 'Số dòng', value: lines },
  ];

  return (
    <View style={styles.container}>
      {stats.map((item, index) => (
        <View
          key={item.label}
          style={[
            styles.item,
            index < 2 && {
              borderRightWidth: 1,
              borderRightColor: theme.border,
            },
          ]}
        >
          <Text style={[styles.value, { color: theme.text }]}>
            {item.value}
          </Text>
          <Text style={[styles.label, { color: theme.muted }]}>
            {item.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 7,
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
  value: {
    fontSize: 24,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  label: {
    fontSize: 11,
    marginTop: 4,
  },
});
