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
import { SCHEDULES } from '../data/scheduleData';
import { SEMESTERS } from '../data/curriculumData';

export default function SubjectCard({
  item,
  onOpenSchedule,
}) {
  const lessons = item.code
    ? SCHEDULES.filter(
        lesson => lesson.code === item.code
      )
    : [];

  const first = lessons[0];

  const group = SEMESTERS.find(
    g => g.id === item.group
  )?.label;

  const color = first?.color || COLORS.primary;

  const bg = first?.lightColor || '#EAF0FF';

  return (
    <EliteCard contentStyle={s.content}>
      <View style={s.row}>
        <View
          style={[
            s.icon,
            { backgroundColor: bg },
          ]}
        >
          <Ionicons
            name={first?.icon || 'book-outline'}
            size={22}
            color={color}
          />
        </View>

        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={[s.code, { color }]}>
            {item.code || 'Chưa có mã môn'}
          </Text>

          <Text style={s.title}>
            {item.subject}
          </Text>
        </View>
      </View>

      <View style={s.metaRow}>
        <Text style={s.meta}>
          {group}

          {item.credits != null
            ? ` · ${item.credits} tín chỉ`
            : ' · Tín chỉ chưa rõ'}
        </Text>
      </View>

      {item.theory != null &&
        item.practice != null && (
          <Text style={s.meta}>
            Lý thuyết: {item.theory}
            {' · '}
            Thực hành: {item.practice}
          </Text>
        )}

      {first ? (
        <TouchableOpacity
          style={s.button}
          onPress={() => onOpenSchedule(first.day)}
          accessibilityRole="button"
        >
          <Text style={s.buttonText}>
            Xem lịch mẫu · {lessons.length} buổi/tuần
          </Text>

          <Ionicons
            name="arrow-forward"
            size={16}
            color={COLORS.primary}
          />
        </TouchableOpacity>
      ) : (
        <Text style={s.muted}>
          Chưa có lịch mẫu
        </Text>
      )}
    </EliteCard>
  );
}

const s = StyleSheet.create({
  content: {
    gap: 10,
    padding: 15,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  icon: {
    height: 43,
    width: 43,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  code: {
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 22,
    color: COLORS.navy,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  meta: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.textSecondary,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    alignSelf: 'flex-start',
    paddingVertical: 6,
  },
  buttonText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
  },
  muted: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
});