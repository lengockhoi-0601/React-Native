
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

import {
  COLORS,
  formatTime,
  formatDate,
} from '../constants/theme';

function formatDuration(seconds) {
  if (seconds === null) return 'Chưa ghi nhận';

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remaining = seconds % 60;

  if (hours > 0) {
    return `${hours} giờ ${minutes} phút ${remaining} giây`;
  }

  if (minutes > 0) {
    return `${minutes} phút ${remaining} giây`;
  }

  return `${remaining} giây`;
}

export default function LifecycleCard({
  lastBackground,
  lastForeground,
  backgroundDuration,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Feather
          name="activity"
          size={22}
          color={COLORS.primary}
        />

        <Text style={styles.title}>
          APPLICATION LIFECYCLE
        </Text>
      </View>

      <Text style={styles.subtitle}>
        Theo dõi vòng đời ứng dụng
      </Text>

      <View style={styles.timeline}>
        <View style={styles.item}>
          <Feather
            name="log-out"
            size={22}
            color={COLORS.amber}
          />

          <Text style={styles.label}>BACKGROUND</Text>

          <Text style={[styles.time, { color: COLORS.amber }]}>
            {formatTime(lastBackground)}
          </Text>

          <Text style={styles.date}>
            {formatDate(lastBackground)}
          </Text>
        </View>

        <Feather
          name="arrow-right"
          size={18}
          color={COLORS.dim}
        />

        <View style={styles.item}>
          <Feather
            name="log-in"
            size={22}
            color={COLORS.primary}
          />

          <Text style={styles.label}>FOREGROUND</Text>

          <Text style={[styles.time, { color: COLORS.primary }]}>
            {formatTime(lastForeground)}
          </Text>

          <Text style={styles.date}>
            {formatDate(lastForeground)}
          </Text>
        </View>
      </View>

      <View style={styles.durationBox}>
        <Feather
          name="clock"
          size={20}
          color={COLORS.amber}
        />

        <View style={styles.durationInfo}>
          <Text style={styles.label}>
            THỜI GIAN CHẠY NỀN
          </Text>

          <Text style={styles.duration}>
            {formatDuration(backgroundDuration)}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  title: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 7,
  },
  timeline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 22,
  },
  item: {
    flex: 1,
    minWidth: 0,
    gap: 7,
  },
  label: {
    color: COLORS.muted,
    fontSize: 11,
    letterSpacing: 0.5,
  },
  time: {
    fontSize: 23,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  date: {
    color: COLORS.muted,
    fontSize: 11,
  },
  durationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 9,
    backgroundColor: '#FBBF2410',
    borderWidth: 1,
    borderColor: '#FBBF2430',
  },
  durationInfo: {
    flex: 1,
  },
  duration: {
    color: COLORS.amber,
    fontSize: 17,
    fontWeight: '800',
    marginTop: 5,
  },
});
