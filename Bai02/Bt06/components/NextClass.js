import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import EliteCard from './EliteCard';
import { COLORS } from '../constants/theme';
import {
  getNextClass,
  formatDate,
  formatCountdown,
} from '../utils/dateUtils';

export default function NextClass({ now, onOpen }) {
  const next = getNextClass(now);

  return (
    <EliteCard style={s.card} contentStyle={s.content}>
      <View style={s.heading}>
        <Ionicons
          name="time-outline"
          color={COLORS.goldDark}
          size={20}
        />
        <Text style={s.title}>Buổi học tiếp theo</Text>
      </View>

      {!next ? (
        <Text style={s.meta}>
          Chưa có lịch học tiếp theo.
        </Text>
      ) : (
        <>
          <View style={s.row}>
            <View
              style={[
                s.icon,
                { backgroundColor: next.lightColor },
              ]}
            >
              <Ionicons
                name={next.icon}
                color={next.color}
                size={25}
              />
            </View>

            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={[s.code, { color: next.color }]}>
                {next.code}
              </Text>

              <Text style={s.subject}>{next.subject}</Text>
            </View>
          </View>

          <View style={s.countdown}>
            <Ionicons
              name="hourglass-outline"
              size={20}
              color={COLORS.goldDark}
            />

            <View style={{ flex: 1 }}>
              <Text style={s.count}>
                {formatCountdown(next.minutesLeft)}
              </Text>

              <Text style={s.meta}>
                {next.dayName}, {formatDate(next.fullDate)}
              </Text>
            </View>
          </View>

          <Text style={s.meta}>
            {next.startTime} – {next.endTime} · Phòng {next.room}
          </Text>

          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => onOpen(next.day, next.fullDate)}
            style={s.button}
          >
            <Text style={s.buttonText}>Xem lịch buổi học</Text>

            <Ionicons
              name="arrow-forward"
              color={COLORS.primary}
              size={17}
            />
          </TouchableOpacity>
        </>
      )}
    </EliteCard>
  );
}

const s = StyleSheet.create({
  card: {
    borderTopWidth: 3,
    borderTopColor: COLORS.gold,
  },
  content: { gap: 13 },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.navy,
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  code: {
    fontSize: 11,
    fontWeight: '800',
  },
  subject: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 23,
  },
  countdown: {
    backgroundColor: COLORS.goldLight,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  count: {
    color: COLORS.goldDark,
    fontWeight: '800',
    fontSize: 14,
  },
  meta: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    paddingVertical: 8,
  },
  buttonText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '700',
  },
});