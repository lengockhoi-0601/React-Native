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
  WEEKDAYS,
  getSchedulesByDay,
} from '../data/scheduleData';

import {
  getWeekRange,
  formatDate,
} from '../utils/dateUtils';

export default function WeekSelector({
  week,
  selectedDay,
  onSelectDay,
  onShiftWeek,
  onToday,
  offset,
}) {
  return (
    <EliteCard contentStyle={s.content}>

      <View style={s.heading}>

        <Text style={s.title}>
          Thời khóa biểu
        </Text>

        <TouchableOpacity
          style={s.today}
          onPress={onToday}
          accessibilityRole="button"
        >
          <Ionicons
            name="today-outline"
            size={15}
            color={COLORS.primary}
          />

          <Text style={s.todayText}>
            Hôm nay
          </Text>
        </TouchableOpacity>

      </View>

      {/* CHUYỂN TUẦN */}
      <View style={s.shift}>

        <TouchableOpacity
          style={s.arrow}
          onPress={() => onShiftWeek(-1)}
          accessibilityRole="button"
          accessibilityLabel="Tuần trước"
        >
          <Ionicons
            name="chevron-back"
            size={19}
            color={COLORS.navy}
          />
        </TouchableOpacity>

        <View style={s.range}>

          <Text style={s.weekText}>
            {offset === 0
              ? 'Tuần hiện tại'
              : offset === -1
              ? 'Tuần trước'
              : offset === 1
              ? 'Tuần sau'
              : `Tuần ${offset > 0 ? '+' : ''}${offset}`}
          </Text>

          <Text style={s.subtitle}>
            {getWeekRange(week)}
          </Text>

        </View>

        <TouchableOpacity
          style={s.arrow}
          onPress={() => onShiftWeek(1)}
          accessibilityRole="button"
          accessibilityLabel="Tuần sau"
        >
          <Ionicons
            name="chevron-forward"
            size={19}
            color={COLORS.navy}
          />
        </TouchableOpacity>

      </View>

      {/* DANH SÁCH 7 NGÀY */}
      <View style={s.week}>

        {week.map(item => {
          const active = item.id === selectedDay;

          const day = WEEKDAYS.find(
            d => d.id === item.id
          );

          const count = getSchedulesByDay(
            item.id
          ).length;

          return (
            <TouchableOpacity
              key={item.id}
              accessibilityRole="button"
              accessibilityState={{
                selected: active,
              }}
              accessibilityLabel={
                `${day.name}, ${formatDate(item.fullDate)}, ${count} buổi học`
              }
              onPress={() => onSelectDay(item.id)}
              style={[
                s.day,
                item.isToday && s.current,
                active && s.active,
              ]}
            >

              <Text
                style={[
                  s.dayName,
                  active && s.activeSmall,
                ]}
              >
                {day.short}
              </Text>

              <Text
                style={[
                  s.number,
                  active && s.activeText,
                ]}
              >
                {item.date}
              </Text>

              <View
                style={[
                  s.dot,
                  {
                    backgroundColor: count
                      ? COLORS.gold
                      : '#C7D0DE',
                  },
                ]}
              />

            </TouchableOpacity>
          );
        })}

      </View>

      {/* CHÚ THÍCH */}
      <View style={s.legend}>

        <View style={s.dot} />
        <Text style={s.subtitle}>Có lịch học</Text>

        <View
          style={[
            s.dot,
            { backgroundColor: '#C7D0DE' },
          ]}
        />
        <Text style={s.subtitle}>Ngày nghỉ</Text>

        <View style={s.ring} />
        <Text style={s.subtitle}>Hôm nay</Text>

      </View>

    </EliteCard>
  );
}

const s = StyleSheet.create({
  content: {
    padding: 12,
    gap: 10,
  },

  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  title: {
    flex: 1,
    fontSize: 21,
    fontWeight: '900',
    color: COLORS.navy,
    letterSpacing: -0.5,
  },

  subtitle: {
    fontSize: 10,
    color: COLORS.textSecondary,
    lineHeight: 15,
  },

  today: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    padding: 8,
    borderRadius: 9,
    backgroundColor: '#EAF0FF',
  },

  todayText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },

  shift: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  arrow: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },

  range: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },

  weekText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.navy,
  },

  week: {
    flexDirection: 'row',
    gap: 4,
  },

  day: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    gap: 5,
    paddingVertical: 9,
    borderRadius: 11,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  current: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },

  active: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.gold,
  },

  dayName: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },

  number: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.navy,
  },

  activeText: {
    color: '#FFFFFF',
  },

  activeSmall: {
    color: '#E8D09C',
  },

  dot: {
    height: 5,
    width: 5,
    borderRadius: 3,
    backgroundColor: COLORS.gold,
  },

  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },

  ring: {
    height: 10,
    width: 10,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 3,
    marginLeft: 3,
  },
});