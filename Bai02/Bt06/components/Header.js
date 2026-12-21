import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS, STUDENT } from '../constants/theme';
import { formatDate } from '../utils/dateUtils';
import { WEEKDAYS } from '../data/scheduleData';

export default function Header({
  now,
  desktop = false,
}) {
  const day = WEEKDAYS.find(
    item => item.id === now.getDay()
  );

  return (
    <View style={s.root}>

      <View style={s.logo}>
        <Ionicons
          name="school-outline"
          size={25}
          color="#E8D09C"
        />
      </View>

      <View style={s.info}>
        <Text style={s.title}>
          {STUDENT.appName}
        </Text>

        <Text style={s.subtitle}>
          {STUDENT.name} · {STUDENT.edition}
        </Text>
      </View>

      {desktop ? (
        <View style={s.dateBox}>

          <Ionicons
            name="calendar-outline"
            size={19}
            color={COLORS.primary}
          />

          <View>
            <Text style={s.day}>
              {day.name}
            </Text>

            <Text style={s.date}>
              {formatDate(now)}
            </Text>
          </View>

        </View>
      ) : (
        <View style={s.mobileDate}>

          <Text style={s.date}>
            {day.short}
          </Text>

          <Text style={s.dateNumber}>
            {now.getDate()}
          </Text>

        </View>
      )}

    </View>
  );
}

const s = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    paddingVertical: 12,
  },

  logo: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },

  info: {
    flex: 1,
    minWidth: 0,
    gap: 3,
  },

  title: {
    fontSize: 23,
    fontWeight: '900',
    letterSpacing: -0.8,
    color: COLORS.navy,
  },

  subtitle: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.textSecondary,
  },

  dateBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.background,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 12,
  },

  day: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.navy,
  },

  date: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },

  mobileDate: {
    width: 42,
    height: 44,
    backgroundColor: '#EAF0FF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dateNumber: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.navy,
  },
});