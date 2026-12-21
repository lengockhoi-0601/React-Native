import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import EliteCard from './EliteCard';

import { COLORS } from '../constants/theme';

import {
  formatDuration,
  getDuration,
} from '../data/scheduleData';

import {
  getClassStatus,
} from '../utils/dateUtils';

function Info({
  icon,
  label,
  value,
  color,
}) {
  return (
    <View style={s.info}>

      <Ionicons
        name={icon}
        size={18}
        color={color}
      />

      <View style={{ flex: 1, minWidth: 0 }}>

        <Text style={s.infoLabel}>
          {label}
        </Text>

        <Text style={s.infoValue}>
          {value}
        </Text>

      </View>

    </View>
  );
}

export default function ScheduleCard({
  item,
  selectedDate,
  now,
}) {
  const status = getClassStatus(
    item,
    selectedDate,
    now
  );

  return (
    <EliteCard
      style={[
        s.card,
        { borderLeftColor: item.color },
      ]}
      contentStyle={s.content}
    >

      {/* TÊN MÔN HỌC */}
      <View style={s.header}>

        <View
          style={[
            s.iconBox,
            { backgroundColor: item.lightColor },
          ]}
        >
          <Ionicons
            name={item.icon}
            color={item.color}
            size={25}
          />
        </View>

        <View style={{ flex: 1, minWidth: 0 }}>

          <Text
            style={[
              s.code,
              { color: item.color },
            ]}
          >
            {item.code}
          </Text>

          <Text style={s.title}>
            {item.subject}
          </Text>

          {item.technology && (
            <Text style={s.technology}>
              {item.technology}
            </Text>
          )}

        </View>

      </View>

      {/* LOẠI BUỔI HỌC VÀ TRẠNG THÁI */}
      <View style={s.tags}>

        <View
          style={[
            s.tag,
            { backgroundColor: item.lightColor },
          ]}
        >
          <Text
            style={[
              s.tagText,
              { color: item.color },
            ]}
          >
            {item.type}
          </Text>
        </View>

        <View
          style={[
            s.tag,
            { backgroundColor: status.background },
          ]}
        >

          <Ionicons
            name={status.icon}
            size={13}
            color={status.color}
          />

          <Text
            style={[
              s.tagText,
              { color: status.color },
            ]}
          >
            {status.label}
          </Text>

        </View>

      </View>

      {/* THỜI GIAN VÀ PHÒNG HỌC */}
      <View style={s.timeRoom}>

        <View style={{ flex: 1.55 }}>

          <Info
            icon="time-outline"
            label={formatDuration(getDuration(item))}
            value={`${item.startTime} – ${item.endTime}`}
            color={item.color}
          />

        </View>

        <View style={s.separator} />

        <View style={{ flex: 1 }}>

          <Info
            icon="location-outline"
            label="Phòng học"
            value={item.room}
            color={item.color}
          />

        </View>

      </View>

      {/* GIẢNG VIÊN */}
      <View style={s.teacher}>

        <Ionicons
          name="person-outline"
          size={17}
          color={COLORS.textSecondary}
        />

        <Text style={s.teacherLabel}>
          Giảng viên
        </Text>

        <Text style={s.teacherName}>
          {item.teacher}
        </Text>

      </View>

    </EliteCard>
  );
}

const s = StyleSheet.create({
  card: {
    borderLeftWidth: 4,
  },

  content: {
    padding: 14,
    gap: 11,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },

  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  code: {
    fontSize: 10,
    fontWeight: '800',
    marginBottom: 3,
  },

  title: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.navy,
    lineHeight: 22,
  },

  technology: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 3,
    lineHeight: 16,
  },

  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },

  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 7,
  },

  tagText: {
    fontSize: 10,
    fontWeight: '700',
  },

  timeRoom: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.background,
    padding: 10,
    borderRadius: 10,
  },

  info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  infoLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    lineHeight: 15,
  },

  infoValue: {
    fontSize: 13,
    color: COLORS.navy,
    fontWeight: '800',
    lineHeight: 19,
  },

  separator: {
    width: 1,
    alignSelf: 'stretch',
    backgroundColor: COLORS.border,
  },

  teacher: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  teacherLabel: {
    flex: 1,
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  teacherName: {
    flex: 1.35,
    textAlign: 'right',
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
  },
});