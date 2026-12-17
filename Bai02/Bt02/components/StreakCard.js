
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '../constants/theme';

export default function StreakCard() {
  const days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View>
          <Text style={styles.title}>5 ngày</Text>
          <Text style={styles.subtitle}>
            Chuỗi học tập minh họa
          </Text>
        </View>

        <Ionicons name="flame" size={38} color={COLORS.red} />
      </View>

      <View style={styles.week}>
        {days.map((day, index) => (
          <View key={day} style={styles.day}>
            <Text style={styles.subtitle}>{day}</Text>

            <View
              style={[
                styles.square,
                {
                  backgroundColor:
                    index < 5 ? COLORS.blue : COLORS.line,
                },
              ]}
            >
              <Ionicons
                name={index < 5 ? 'checkmark' : 'remove'}
                size={18}
                color={index < 5 ? COLORS.white : COLORS.gray}
              />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: COLORS.black,
    backgroundColor: COLORS.paper,
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: COLORS.black,
  },
  subtitle: {
    fontSize: 10,
    color: COLORS.gray,
    marginTop: 4,
  },
  week: {
    flexDirection: 'row',
    gap: 5,
    marginTop: 18,
  },
  day: {
    flex: 1,
    alignItems: 'center',
  },
  square: {
    width: '100%',
    aspectRatio: 1,
    marginTop: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
