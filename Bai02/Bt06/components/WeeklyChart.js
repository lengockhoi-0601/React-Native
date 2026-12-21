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
  getWeeklyChart,
  getStatistics,
  formatDuration,
  compactDuration,
} from '../data/scheduleData';

export default function WeeklyChart({
  selectedDay,
  onSelectDay,
}) {
  const data = getWeeklyChart();
  const stats = getStatistics();

  const busiest = data.reduce(
    (a, b) => b.minutes > a.minutes ? b : a,
    data[0]
  );

  const max = Math.max(1, busiest.minutes);

  return (
    <EliteCard contentStyle={s.content}>
      <View style={s.heading}>
        <View style={{ flex: 1 }}>
          <Text style={s.title}>Nhịp độ học tập</Text>
          <Text style={s.subtitle}>
            Thời lượng lịch mẫu mỗi tuần
          </Text>
        </View>

        <Ionicons
          name="stats-chart-outline"
          color={COLORS.primary}
          size={24}
        />
      </View>

      <Text style={s.total}>
        {formatDuration(stats.totalMinutes)}
      </Text>

      <View style={s.chart}>
        {data.map(item => {
          const active = item.id === selectedDay;

          return (
            <TouchableOpacity
              key={item.id}
              style={s.column}
              onPress={() => onSelectDay(item.id)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              accessibilityLabel={
                `${item.name}, ${formatDuration(item.minutes)}`
              }
            >
              <Text style={[s.value, active && s.selected]}>
                {item.minutes
                  ? compactDuration(item.minutes)
                  : '0'}
              </Text>

              <View style={s.track}>
                <View
                  style={[
                    s.bar,
                    {
                      height: Math.round(item.minutes / max * 88),
                      backgroundColor: active
                        ? COLORS.gold
                        : COLORS.primary,
                    },
                  ]}
                />
              </View>

              <Text style={[s.day, active && s.selected]}>
                {item.short}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={s.insight}>
        <Ionicons
          name="bulb-outline"
          color={COLORS.goldDark}
          size={19}
        />

        <Text style={s.insightText}>
          {busiest.minutes
            ? `${busiest.name} có thời lượng học cao nhất (${formatDuration(busiest.minutes)}).`
            : 'Tuần này chưa có lịch học.'}
        </Text>
      </View>

      <Text style={s.subtitle}>
        Chạm vào cột để xem lịch của ngày đó.
      </Text>
    </EliteCard>
  );
}

const s = StyleSheet.create({
  content: { gap: 13 },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.navy,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
  total: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.navy,
  },
  chart: {
    flexDirection: 'row',
    gap: 3,
  },
  column: {
    flex: 1,
    alignItems: 'center',
    gap: 7,
    minWidth: 0,
  },
  value: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  day: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  selected: {
    fontWeight: '800',
    color: COLORS.goldDark,
  },
  track: {
    width: '75%',
    maxWidth: 35,
    height: 88,
    backgroundColor: COLORS.surface,
    borderRadius: 7,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
    borderRadius: 7,
  },
  insight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 11,
    borderRadius: 11,
    backgroundColor: COLORS.goldLight,
  },
  insightText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.goldDark,
  },
});