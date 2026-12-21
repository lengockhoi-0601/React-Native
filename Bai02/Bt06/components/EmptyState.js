import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import EliteCard from './EliteCard';
import { COLORS, STUDENT } from '../constants/theme';

export default function EmptyState({ onToday }) {
  return (
    <EliteCard contentStyle={s.content}>
      <View style={s.icon}>
        <Ionicons
          name="cafe-outline"
          size={42}
          color={COLORS.goldDark}
        />
      </View>

      <Text style={s.title}>Không có lịch học</Text>

      <Text style={s.subtitle}>
        {STUDENT.firstName} ơi, ngày được chọn không có
        buổi học trong lịch mẫu. Bạn có thể nghỉ ngơi,
        ôn tập hoặc chuẩn bị bài cho ngày tiếp theo.
      </Text>

      {onToday && (
        <TouchableOpacity
          style={s.button}
          onPress={onToday}
          accessibilityRole="button"
        >
          <Ionicons
            name="today-outline"
            color={COLORS.white}
            size={17}
          />
          <Text style={s.buttonText}>Về hôm nay</Text>
        </TouchableOpacity>
      )}
    </EliteCard>
  );
}

const s = StyleSheet.create({
  content: {
    alignItems: 'center',
    gap: 13,
    paddingVertical: 30,
  },
  icon: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: COLORS.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 23,
    fontWeight: '900',
    color: COLORS.navy,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },
  buttonText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.white,
  },
});