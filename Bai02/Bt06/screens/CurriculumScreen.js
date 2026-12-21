import React, {
  useState,
  useMemo,
} from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '../constants/theme';

import {
  CURRICULUM,
  filterSubjects,
} from '../data/curriculumData';

import SemesterSelector from '../components/SemesterSelector';
import SubjectCard from '../components/SubjectCard';
import EliteCard from '../components/EliteCard';

import { SCHEDULES } from '../data/scheduleData';

export default function CurriculumScreen({
  onOpenSchedule,
}) {
  const { width } = useWindowDimensions();

  const [group, setGroup] = useState('all');

  const [query, setQuery] = useState('');

  const [scheduledOnly, setScheduledOnly] =
    useState(false);

  const scheduledCodes = useMemo(
    () => new Set(
      SCHEDULES.map(item => item.code)
    ),
    []
  );

  const items = useMemo(
    () =>
      filterSubjects(group, query).filter(
        item =>
          !scheduledOnly ||
          scheduledCodes.has(item.code)
      ),
    [
      group,
      query,
      scheduledOnly,
      scheduledCodes,
    ]
  );

  const knownCredits = items.reduce(
    (total, item) => total + (item.credits ?? 0),
    0
  );

  const missingCredits = items.filter(
    item => item.credits == null
  ).length;

  const clear = () => {
    setQuery('');
    setGroup('all');
    setScheduledOnly(false);
  };

  return (
    <View style={s.root}>
      <Text style={s.title}>
        Chương trình đào tạo
      </Text>

      <Text style={s.subtitle}>
        Danh mục {CURRICULUM.length} môn theo bảng
        chương trình đào tạo bạn cung cấp.
      </Text>

      <EliteCard contentStyle={s.filters}>
        <View style={s.inputWrap}>
          <Ionicons
            name="search-outline"
            size={20}
            color={COLORS.textSecondary}
          />

          <TextInput
            style={s.input}
            value={query}
            onChangeText={setQuery}
            placeholder="Tìm tên môn hoặc mã môn"
            placeholderTextColor={COLORS.textMuted}
            autoCorrect={false}
            accessibilityLabel="Tìm môn học"
          />

          {!!query && (
            <TouchableOpacity
              onPress={() => setQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Xóa từ khóa"
            >
              <Ionicons
                name="close-circle"
                size={20}
                color={COLORS.textSecondary}
              />
            </TouchableOpacity>
          )}
        </View>

        <Text style={s.label}>
          Năm học và học kỳ
        </Text>

        <SemesterSelector
          selected={group}
          onChange={setGroup}
        />

        <TouchableOpacity
          accessibilityRole="checkbox"
          accessibilityState={{
            checked: scheduledOnly,
          }}
          onPress={() =>
            setScheduledOnly(v => !v)
          }
          style={s.checkbox}
        >
          <Ionicons
            name={
              scheduledOnly
                ? 'checkbox'
                : 'square-outline'
            }
            color={COLORS.primary}
            size={21}
          />

          <Text style={s.label}>
            Chỉ môn có lịch mẫu
          </Text>
        </TouchableOpacity>
      </EliteCard>

      <View style={s.results}>
        <View style={{ flex: 1 }}>
          <Text style={s.count}>
            {items.length} / {CURRICULUM.length} môn
          </Text>

          <Text style={s.subtitle}>
            {knownCredits} tín chỉ đã biết

            {missingCredits
              ? ` · ${missingCredits} môn chưa rõ tín chỉ`
              : ''}
          </Text>
        </View>

        <TouchableOpacity
          onPress={clear}
          accessibilityRole="button"
        >
          <Text style={s.reset}>
            Đặt lại
          </Text>
        </TouchableOpacity>
      </View>

      {!items.length ? (
        <EliteCard contentStyle={s.empty}>
          <Ionicons
            name="search-outline"
            size={35}
            color={COLORS.primary}
          />

          <Text style={s.count}>
            Không tìm thấy môn học
          </Text>

          <Text style={s.subtitle}>
            Thử đổi từ khóa hoặc bộ lọc.
          </Text>
        </EliteCard>
      ) : (
        <View style={s.list}>
          {items.map(item => (
            <View
              key={item.id}
              style={
                width >= 850
                  ? s.half
                  : s.full
              }
            >
              <SubjectCard
                item={item}
                onOpenSchedule={onOpenSchedule}
              />
            </View>
          ))}
        </View>
      )}

      <Text style={s.subtitle}>
        Nguồn: danh sách chương trình đào tạo
        do bạn cung cấp. Tín chỉ chưa rõ được để trống;
        lịch mẫu không đại diện cho toàn bộ các học kỳ.
      </Text>
    </View>
  );
}

const s = StyleSheet.create({
  root: {
    gap: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.navy,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 19,
    color: COLORS.textSecondary,
  },
  filters: {
    gap: 12,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
    borderRadius: 11,
    paddingHorizontal: 11,
  },
  input: {
    flex: 1,
    minWidth: 0,
    fontSize: 14,
    color: COLORS.text,
    paddingVertical: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.navy,
  },
  checkbox: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    paddingVertical: 4,
  },
  results: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  count: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.navy,
  },
  reset: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.primary,
    padding: 8,
  },
  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  half: {
    width: '48.5%',
    flexGrow: 1,
  },
  full: {
    width: '100%',
  },
  empty: {
    alignItems: 'center',
    gap: 10,
    paddingVertical: 24,
  },
});