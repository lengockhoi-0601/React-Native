import React from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../constants/theme';
import { getDates } from '../utils/format';

export default function DateSelector({
  selected,
  onSelect,
}) {
  const dates = getDates();

  const activeDate =
    dates.find((item) => item.key === selected) ||
    dates[0];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.monthRow}>
          <Ionicons
            name="calendar-outline"
            size={19}
            color={COLORS.goldDark}
          />

          <Text style={styles.month}>
            Tháng {activeDate.month} năm {activeDate.year}
          </Text>
        </View>

        <Text style={styles.selectedDate}>
          {selected}
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {dates.map((item, index) => {
          const active = item.key === selected;

          return (
            <Pressable
              key={item.key}
              onPress={() => onSelect(item.key)}
              accessibilityRole="button"
              accessibilityLabel={item.key}
              accessibilityState={{ selected: active }}
              style={({ pressed }) => [
                styles.card,
                active && styles.activeCard,
                pressed && { opacity: 0.8 },
              ]}
            >
              <Text style={[
                styles.weekday,
                active && styles.activeText,
              ]}>
                {index === 0 ? 'Hôm nay' : item.weekday}
              </Text>

              <Text style={[
                styles.day,
                active && styles.activeText,
              ]}>
                {String(item.day).padStart(2, '0')}
              </Text>

              <Text style={[
                styles.monthShort,
                active && styles.activeText,
              ]}>
                Th.{item.month}
              </Text>

              {active && (
                <Ionicons
                  name="checkmark-circle"
                  size={14}
                  color={COLORS.goldLight}
                />
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 13,
    borderRadius: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 15,
  },
  monthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  month: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  selectedDate: {
    color: COLORS.goldDark,
    fontSize: 11,
    fontWeight: '600',
  },
  list: {
    gap: 8,
    paddingBottom: 3,
  },
  card: {
    width: 67,
    height: 112,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    gap: 5,
  },
  activeCard: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.gold,
  },
  weekday: {
    fontSize: 10,
    color: COLORS.muted,
  },
  day: {
    fontFamily: FONTS.serif,
    fontSize: 29,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  monthShort: {
    fontSize: 11,
    color: COLORS.goldDark,
  },
  activeText: {
    color: COLORS.goldLight,
  },
});