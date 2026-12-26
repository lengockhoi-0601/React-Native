
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

import {
  COLORS,
  formatDate,
  formatTime,
} from '../constants/theme';

export default function MissionLog({ events }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Feather
          name="list"
          size={23}
          color={COLORS.primary}
        />

        <View style={styles.headerInfo}>
          <Text style={styles.title}>MISSION LOG</Text>

          <Text style={styles.subtitle}>
            Nhật ký 5 sự kiện gần nhất
          </Text>
        </View>

        <View style={styles.counter}>
          <Text style={styles.counterText}>
            {String(events.length).padStart(2, '0')}/05
          </Text>
        </View>
      </View>

      <View style={styles.logBox}>
        {events.length === 0 && (
          <Text style={styles.empty}>
            Chưa có sự kiện nào.
          </Text>
        )}

        {events.map((event, index) => (
          <View key={event.id} style={styles.event}>
            <View style={styles.timeline}>
              <View style={[
                styles.iconBox,
                {
                  borderColor: event.color + '55',
                  backgroundColor: event.color + '15',
                },
              ]}>
                <Feather
                  name={event.icon}
                  size={18}
                  color={event.color}
                />
              </View>

              {index < events.length - 1 && (
                <View style={styles.line} />
              )}
            </View>

            <View style={styles.eventContent}>
              <View style={styles.eventHeader}>
                <Text style={[
                  styles.eventTitle,
                  { color: event.color },
                ]}>
                  {event.title}
                </Text>

                {index === 0 && (
                  <Text style={styles.latest}>NEW</Text>
                )}
              </View>

              <Text style={styles.description}>
                {event.description}
              </Text>

              <View style={styles.timeRow}>
                <Feather
                  name="clock"
                  size={12}
                  color={COLORS.muted}
                />

                <Text style={styles.time}>
                  {formatTime(event.time)}
                </Text>

                <Text style={styles.date}>
                  {formatDate(event.time)}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <Text style={styles.note}>
        Tự động cập nhật · Mới nhất ở trên cùng
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 22,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  headerInfo: {
    flex: 1,
  },
  title: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 1,
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 4,
  },
  counter: {
    paddingHorizontal: 11,
    paddingVertical: 8,
    backgroundColor: '#102B40',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  counterText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '900',
  },
  logBox: {
    padding: 16,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  event: {
    flexDirection: 'row',
    gap: 12,
    minHeight: 90,
  },
  timeline: {
    width: 38,
    alignItems: 'center',
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    flex: 1,
    width: 1,
    backgroundColor: COLORS.border,
    marginVertical: 4,
  },
  eventContent: {
    flex: 1,
    paddingTop: 3,
    paddingBottom: 20,
  },
  eventHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  eventTitle: {
    fontSize: 13,
    fontWeight: '800',
  },
  latest: {
    color: COLORS.primary,
    backgroundColor: '#38BDF818',
    fontSize: 9,
    fontWeight: '900',
    paddingHorizontal: 5,
    paddingVertical: 3,
    borderRadius: 3,
  },
  description: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 5,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 8,
  },
  time: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  date: {
    color: COLORS.muted,
    fontSize: 11,
  },
  empty: {
    color: COLORS.muted,
    textAlign: 'center',
    padding: 20,
  },
  note: {
    color: COLORS.muted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 12,
  },
});
