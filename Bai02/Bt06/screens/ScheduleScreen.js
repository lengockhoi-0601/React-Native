import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

import WeekSelector from '../components/WeekSelector';
import ScheduleList from '../components/ScheduleList';
import WeeklyChart from '../components/WeeklyChart';
import NextClass from '../components/NextClass';

export default function ScheduleScreen({
  week,
  selectedDay,
  selectedDate,
  schedules,
  now,
  offset,
  onSelectDay,
  onShiftWeek,
  onToday,
  onChartDay,
  onOpenSchedule,
}) {
  const { width } = useWindowDimensions();
  const wide = width >= 850;

  return (
    <View style={s.root}>

      {/* LỊCH TUẦN */}
      <WeekSelector
        week={week}
        selectedDay={selectedDay}
        onSelectDay={onSelectDay}
        onShiftWeek={onShiftWeek}
        onToday={onToday}
        offset={offset}
      />

      <View style={s.notice}>
        <Ionicons
          name="information-circle-outline"
          color={COLORS.goldDark}
          size={16}
        />

        <Text style={s.note}>
          Lịch minh họa hằng tuần · Giờ, phòng và
          giảng viên là dữ liệu mẫu.
        </Text>
      </View>

      {/* DASHBOARD */}
      <View
        style={[
          s.layout,
          wide && s.wide,
        ]}
      >

        {/* CỘT TRÁI: LỊCH HỌC */}
        <View
          style={[
            s.main,
            wide && s.mainWide,
          ]}
        >

          <ScheduleList
            selectedDay={selectedDay}
            selectedDate={selectedDate}
            schedules={schedules}
            now={now}
            onToday={onToday}
          />

        </View>

        {/* CỘT PHẢI: THỐNG KÊ */}
        <View
          style={[
            s.side,
            wide && s.sideWide,
          ]}
        >

          <NextClass
            now={now}
            onOpen={onOpenSchedule}
          />

          <WeeklyChart
            selectedDay={selectedDay}
            onSelectDay={onChartDay}
          />

        </View>

      </View>

    </View>
  );
}

const s = StyleSheet.create({
  root: {
    gap: 13,
  },

  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 10,
    paddingVertical: 9,
    backgroundColor: COLORS.goldLight,
    borderRadius: 10,
  },

  note: {
    flex: 1,
    color: COLORS.goldDark,
    fontSize: 11,
    lineHeight: 16,
  },

  layout: {
    gap: 18,
  },

  wide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 20,
  },

  main: {
    minWidth: 0,
  },

  mainWide: {
    flex: 1.55,
  },

  side: {
    gap: 14,
    minWidth: 0,
  },

  sideWide: {
    flex: 1,
  },
});