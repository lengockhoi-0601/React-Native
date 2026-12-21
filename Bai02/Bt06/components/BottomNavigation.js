import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export const TABS = [
  {
    id: 'home',
    label: 'Tổng quan',
    icon: 'home-outline',
  },
  {
    id: 'schedule',
    label: 'Lịch học',
    icon: 'calendar-outline',
  },
  {
    id: 'curriculum',
    label: 'Môn học',
    icon: 'library-outline',
  },
  {
    id: 'profile',
    label: 'Cá nhân',
    icon: 'person-circle-outline',
  },
];

export default function BottomNavigation({
  active,
  onChange,
  desktop = false,
}) {
  return (
    <View
      style={[
        s.root,
        desktop && s.desktopRoot,
      ]}
    >
      <View
        style={[
          s.inner,
          desktop && s.desktopInner,
        ]}
      >
        {TABS.map(item => {
          const selected = active === item.id;

          return (
            <TouchableOpacity
              key={item.id}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              activeOpacity={0.8}
              onPress={() => onChange(item.id)}
              style={[
                s.tab,
                desktop && s.desktopTab,
                selected && s.active,
              ]}
            >

              <Ionicons
                name={item.icon}
                size={desktop ? 19 : 21}
                color={
                  selected
                    ? COLORS.white
                    : COLORS.textSecondary
                }
              />

              <Text
                style={[
                  s.label,
                  selected && s.activeLabel,
                ]}
              >
                {item.label}
              </Text>

            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },

  desktopRoot: {
    borderTopWidth: 0,
    paddingHorizontal: 0,
    paddingTop: 0,
    paddingBottom: 12,
  },

  inner: {
    flexDirection: 'row',
    gap: 5,
    width: '100%',
  },

  desktopInner: {
    gap: 8,
  },

  tab: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    gap: 4,
    borderRadius: 11,
  },

  desktopTab: {
    flexDirection: 'row',
    paddingVertical: 11,
    gap: 8,
  },

  active: {
    backgroundColor: COLORS.navy,
  },

  label: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },

  activeLabel: {
    color: COLORS.white,
    fontWeight: '800',
  },
});