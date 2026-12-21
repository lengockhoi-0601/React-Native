import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import StudentOverview from '../components/StudentOverview';
import NextClass from '../components/NextClass';
import WeeklyChart from '../components/WeeklyChart';
import EliteCard from '../components/EliteCard';

import { COLORS } from '../constants/theme';

import {
  CURRICULUM,
  SEMESTERS,
} from '../data/curriculumData';

export default function HomeScreen({
  now,
  selectedDay,
  onOpenSchedule,
  onOpenCurriculum,
}) {
  const { width } = useWindowDimensions();

  const wide = width >= 850;

  return (
    <View
      style={[
        s.layout,
        wide && s.wide,
      ]}
    >
      <View style={s.column}>
        <StudentOverview now={now} />
      </View>

      <View style={s.column}>
        <NextClass
          now={now}
          onOpen={onOpenSchedule}
        />

        <WeeklyChart
          selectedDay={selectedDay}
          onSelectDay={day => onOpenSchedule(day)}
        />

        <EliteCard contentStyle={s.card}>
          <View style={s.heading}>
            <Text style={s.title}>
              Chương trình đào tạo
            </Text>

            <Ionicons
              name="library-outline"
              color={COLORS.primary}
              size={22}
            />
          </View>

          {SEMESTERS.slice(1).map(group => {
            const count = CURRICULUM.filter(
              c => c.group === group.id
            ).length;

            return (
              <View
                key={group.id}
                style={s.group}
              >
                <View style={s.heading}>
                  <Text style={s.label}>
                    {group.label}
                  </Text>

                  <Text style={s.count}>
                    {count} môn
                  </Text>
                </View>

                <View style={s.track}>
                  <View
                    style={[
                      s.fill,
                      {
                        width: `${
                          count /
                          Math.max(
                            1,
                            ...SEMESTERS.slice(1).map(
                              g =>
                                CURRICULUM.filter(
                                  c => c.group === g.id
                                ).length
                            )
                          ) *
                          100
                        }%`,
                      },
                    ]}
                  />
                </View>
              </View>
            );
          })}

          <TouchableOpacity
            onPress={onOpenCurriculum}
            accessibilityRole="button"
            style={s.button}
          >
            <Text style={s.buttonText}>
              Xem tất cả {CURRICULUM.length} môn
            </Text>

            <Ionicons
              name="arrow-forward"
              color={COLORS.primary}
              size={18}
            />
          </TouchableOpacity>
        </EliteCard>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  layout: {
    gap: 16,
  },
  wide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 20,
  },
  column: {
    flex: 1,
    minWidth: 0,
    gap: 16,
  },
  card: {
    gap: 14,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.navy,
  },
  group: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  count: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.navy,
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
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 6,
  },
  buttonText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '800',
  },
});