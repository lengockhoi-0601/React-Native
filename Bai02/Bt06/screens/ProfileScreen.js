import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import StudentOverview from '../components/StudentOverview';
import EliteCard from '../components/EliteCard';

import {
  COLORS,
  STUDENT,
} from '../constants/theme';

export default function ProfileScreen({
  now,
  onOpenSchedule,
  onOpenCurriculum,
}) {
  return (
    <View style={s.root}>
      <Text style={s.heading}>
        Hồ sơ cá nhân
      </Text>

      <StudentOverview
        now={now}
        identityOnly
      />

      <EliteCard contentStyle={s.content}>
        <Text style={s.title}>
          Thông tin học tập
        </Text>

        {[
          ['Họ và tên', STUDENT.name],

          ['Mã sinh viên', STUDENT.studentId],

          ['Ngành', STUDENT.major],

          ['Bài tập', 'Bài 2 · Bt06'],

          [
            'Ứng dụng',
            `${STUDENT.appName} ${STUDENT.version}`,
          ],
        ].map(([label, value]) => (
          <View
            key={label}
            style={s.row}
          >
            <Text style={s.label}>
              {label}
            </Text>

            <Text style={s.value}>
              {value}
            </Text>
          </View>
        ))}
      </EliteCard>

      <EliteCard contentStyle={s.content}>
        <Text style={s.title}>
          Truy cập nhanh
        </Text>

        <TouchableOpacity
          style={s.link}
          onPress={() =>
            onOpenSchedule(now.getDay())
          }
          accessibilityRole="button"
        >
          <Ionicons
            name="today-outline"
            size={21}
            color={COLORS.primary}
          />

          <Text style={s.linkText}>
            Lịch học hôm nay
          </Text>

          <Ionicons
            name="chevron-forward"
            color={COLORS.textMuted}
            size={18}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={s.link}
          onPress={onOpenCurriculum}
          accessibilityRole="button"
        >
          <Ionicons
            name="library-outline"
            size={21}
            color={COLORS.primary}
          />

          <Text style={s.linkText}>
            Danh mục môn học
          </Text>

          <Ionicons
            name="chevron-forward"
            color={COLORS.textMuted}
            size={18}
          />
        </TouchableOpacity>
      </EliteCard>

      <EliteCard contentStyle={s.content}>
        <Text style={s.title}>
          Về ứng dụng
        </Text>

        <Text style={s.description}>
          ScheduleApp là bài thực hành xây dựng
          giao diện React Native. Chương trình
          đào tạo lấy từ bảng sinh viên cung cấp;
          thời khóa biểu, phòng học và giảng viên
          là dữ liệu minh họa, không kết nối hệ
          thống của trường.
        </Text>
      </EliteCard>
    </View>
  );
}

const s = StyleSheet.create({
  root: {
    gap: 14,
  },
  heading: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.navy,
  },
  content: {
    gap: 13,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.navy,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 10,
    alignItems: 'center',
  },
  label: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  value: {
    flex: 1.3,
    fontWeight: '700',
    color: COLORS.navy,
    fontSize: 13,
    textAlign: 'right',
  },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 9,
  },
  linkText: {
    flex: 1,
    fontWeight: '700',
    color: COLORS.primary,
    fontSize: 14,
  },
  description: {
    fontSize: 13,
    lineHeight: 21,
    color: COLORS.textSecondary,
  },
});