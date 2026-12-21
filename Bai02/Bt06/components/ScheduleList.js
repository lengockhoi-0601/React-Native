import React, {
  useEffect,
  useRef,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import EliteCard from './EliteCard';
import ScheduleCard from './ScheduleCard';
import EmptyState from './EmptyState';

import { COLORS } from '../constants/theme';

import {
  WEEKDAYS,
  formatDuration,
  getDuration,
} from '../data/scheduleData';

import {
  formatDate,
  getClassDate,
} from '../utils/dateUtils';

export default function ScheduleList({
  selectedDay,
  selectedDate,
  schedules,
  now,
  onToday,
}) {
  const animation = useRef(
    new Animated.Value(1)
  ).current;

  const dateKey = formatDate(selectedDate);

  useEffect(() => {
    animation.setValue(0);

    const transition = Animated.timing(
      animation,
      {
        toValue: 1,
        duration: 220,
        useNativeDriver: Platform.OS !== 'web',
      }
    );

    transition.start();

    return () => transition.stop();
  }, [dateKey, animation]);

  const day = WEEKDAYS.find(
    item => item.id === selectedDay
  );

  const total = schedules.reduce(
    (sum, item) => sum + getDuration(item),
    0
  );

  const ended = schedules.filter(
    item =>
      now >= getClassDate(
        selectedDate,
        item.endTime
      )
  ).length;

  const progress = schedules.length
    ? (ended / schedules.length) * 100
    : 0;

  const today =
    selectedDate.toDateString() ===
    now.toDateString();

  return (
    <View style={s.root}>

      {/* TIÊU ĐỀ NGÀY */}
      <View style={s.heading}>

        <View style={{ flex: 1 }}>
          <Text style={s.title}>
            {day.name}
          </Text>

          <Text style={s.subtitle}>
            {dateKey}
            {today ? ' · Hôm nay' : ''}
          </Text>
        </View>

        <View style={s.count}>
          <Ionicons
            name="book-outline"
            size={16}
            color={COLORS.primary}
          />

          <Text style={s.countText}>
            {schedules.length} buổi
          </Text>
        </View>

      </View>

      <Animated.View
        style={{
          opacity: animation,
          transform: [
            {
              translateY: animation.interpolate({
                inputRange: [0, 1],
                outputRange: [6, 0],
              }),
            },
          ],
          gap: 12,
        }}
      >

        {schedules.length === 0 ? (

          <EmptyState
            onToday={today ? undefined : onToday}
          />

        ) : (

          <>

            {/* THỐNG KÊ TRONG NGÀY */}
            <EliteCard contentStyle={s.summary}>

              <View style={s.summaryRow}>

                <View style={s.summaryIcon}>
                  <Ionicons
                    name="time-outline"
                    size={22}
                    color={COLORS.goldDark}
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={s.total}>
                    {formatDuration(total)}
                  </Text>

                  <Text style={s.subtitle}>
                    Thời lượng trong ngày
                  </Text>
                </View>

                <View style={s.ended}>
                  <Text style={s.endedNumber}>
                    {ended}/{schedules.length}
                  </Text>

                  <Text style={s.subtitle}>
                    Đã kết thúc
                  </Text>
                </View>

              </View>

              <View style={s.track}>
                <View
                  style={[
                    s.fill,
                    { width: `${progress}%` },
                  ]}
                />
              </View>

            </EliteCard>

            {/* DANH SÁCH CÁC BUỔI HỌC */}
            {schedules.map(item => (
              <ScheduleCard
                key={item.id}
                item={item}
                selectedDate={selectedDate}
                now={now}
              />
            ))}

          </>

        )}

      </Animated.View>

    </View>
  );
}

const s = StyleSheet.create({
  root: {
    gap: 12,
  },

  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  title: {
    fontSize: 25,
    fontWeight: '900',
    color: COLORS.navy,
    letterSpacing: -0.6,
  },

  subtitle: {
    fontSize: 11,
    lineHeight: 17,
    color: COLORS.textSecondary,
  },

  count: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: '#EAF0FF',
    borderRadius: 10,
  },

  countText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '800',
  },

  summary: {
    padding: 12,
    gap: 10,
  },

  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  summaryIcon: {
    backgroundColor: COLORS.goldLight,
    width: 40,
    height: 40,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  total: {
    fontSize: 17,
    fontWeight: '900',
    color: COLORS.navy,
  },

  ended: {
    alignItems: 'flex-end',
    paddingLeft: 8,
  },

  endedNumber: {
    fontSize: 17,
    fontWeight: '900',
    color: COLORS.primary,
  },

  track: {
    height: 6,
    backgroundColor: COLORS.surface,
    borderRadius: 5,
    overflow: 'hidden',
  },

  fill: {
    height: 6,
    backgroundColor: COLORS.primary,
    borderRadius: 5,
  },
});