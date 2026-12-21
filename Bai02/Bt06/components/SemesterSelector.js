import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { COLORS } from '../constants/theme';
import { SEMESTERS } from '../data/curriculumData';

export default function SemesterSelector({
  selected,
  onChange,
}) {
  return (
    <View style={s.root}>
      {SEMESTERS.map(item => {
        const active = item.id === selected;

        return (
          <TouchableOpacity
            key={item.id}
            onPress={() => onChange(item.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={[
              s.button,
              active && s.active,
            ]}
          >
            <Text style={[s.label, active && s.activeText]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  root: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  button: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  active: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  activeText: {
    color: COLORS.white,
  },
});