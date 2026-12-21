import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import EliteCard from './EliteCard';
import { COLORS, STUDENT } from '../constants/theme';
import { getGreeting } from '../utils/dateUtils';
import {
  getStatistics,
  compactDuration,
} from '../data/scheduleData';
import { CURRICULUM } from '../data/curriculumData';

export default function StudentOverview({
  now,
  identityOnly = false,
}) {
  const stats = getStatistics();

  const values = [
    [
      'book-outline',
      String(stats.subjects).padStart(2, '0'),
      'Môn trong lịch mẫu',
      '#2345A6',
      '#EAF0FF',
    ],
    [
      'calendar-outline',
      String(stats.lessons).padStart(2, '0'),
      'Buổi học / tuần',
      '#137158',
      '#E6F5EF',
    ],
    [
      'time-outline',
      compactDuration(stats.totalMinutes),
      'Thời lượng / tuần',
      '#805811',
      '#FBF3E2',
    ],
    [
      'cafe-outline',
      String(stats.freeDays).padStart(2, '0'),
      'Ngày nghỉ / tuần',
      '#7047B5',
      '#F1EBFC',
    ],
  ];

  return (
    <View style={s.root}>
      <View style={s.profile}>
        <View pointerEvents="none" style={s.ring} />

        <View style={s.row}>
          <Text style={s.greeting}>
            {getGreeting(now)}, {STUDENT.firstName}!
          </Text>
          <Ionicons
            name="school-outline"
            size={29}
            color="#E8D09C"
          />
        </View>

        <Text style={s.name}>{STUDENT.name}</Text>

        <Text style={s.major}>
          Sinh viên {STUDENT.major}
        </Text>

        <View style={s.line} />

        <View style={s.row}>
          <View style={{ flex: 1 }}>
            <Text style={s.label}>Mã sinh viên</Text>
            <Text style={s.id}>{STUDENT.studentId}</Text>
          </View>

          <View>
            <Text style={s.label}>Chuyên ngành</Text>
            <Text style={s.gold}>CNTT</Text>
          </View>
        </View>

        <Text style={s.slogan}>{STUDENT.slogan}</Text>
      </View>

      {!identityOnly && (
        <>
          <View style={s.row}>
            <Text style={s.heading}>Tổng quan tuần học</Text>
            <Text style={s.note}>Lịch mẫu</Text>
          </View>

          {[values.slice(0, 2), values.slice(2)].map(
            (pair, i) => (
              <View key={i} style={s.statRow}>
                {pair.map(
                  ([icon, value, label, color, bg]) => (
                    <EliteCard
                      key={label}
                      style={s.stat}
                      contentStyle={s.statContent}
                    >
                      <View
                        style={[
                          s.icon,
                          { backgroundColor: bg },
                        ]}
                      >
                        <Ionicons
                          name={icon}
                          size={20}
                          color={color}
                        />
                      </View>

                      <Text style={s.value}>{value}</Text>
                      <Text style={s.statLabel}>{label}</Text>
                    </EliteCard>
                  )
                )}
              </View>
            )
          )}

          <EliteCard contentStyle={s.curriculum}>
            <Ionicons
              name="library-outline"
              size={24}
              color={COLORS.primary}
            />
            <View style={{ flex: 1 }}>
              <Text style={s.curriculumTitle}>
                {CURRICULUM.length} môn trong chương trình đào tạo
              </Text>
              <Text style={s.note}>
                3 năm · 5 học kỳ xác định · nhóm bổ sung/tốt nghiệp
              </Text>
            </View>
          </EliteCard>
        </>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  root: { gap: 12 },
  profile: {
    padding: 21,
    borderRadius: 22,
    overflow: 'hidden',
    gap: 7,
    backgroundColor: COLORS.navy,
  },
  ring: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 25,
    borderColor: '#FFFFFF0C',
    right: -100,
    top: -100,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  greeting: {
    color: '#D7E1F8',
    fontSize: 13,
    flex: 1,
  },
  name: {
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: -0.7,
    color: '#FFF',
  },
  major: {
    color: '#D7E1F8',
    fontSize: 13,
  },
  line: {
    height: 1,
    backgroundColor: '#C7A66A75',
    marginVertical: 11,
  },
  label: {
    color: '#D7E1F8',
    fontSize: 11,
    marginBottom: 5,
  },
  id: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  gold: {
    fontSize: 16,
    fontWeight: '800',
    color: '#E8D09C',
  },
  slogan: {
    fontSize: 12,
    color: '#E8D09C',
    marginTop: 12,
    fontStyle: 'italic',
  },
  heading: {
    fontSize: 19,
    color: COLORS.navy,
    fontWeight: '800',
    flex: 1,
  },
  note: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  statRow: {
    flexDirection: 'row',
    gap: 10,
  },
  stat: {
    flex: 1,
    minWidth: 0,
  },
  statContent: {
    padding: 14,
    gap: 7,
  },
  icon: {
    height: 36,
    width: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    fontSize: 27,
    fontWeight: '900',
    color: COLORS.navy,
    letterSpacing: -0.7,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 17,
  },
  curriculum: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  curriculumTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 20,
  },
});