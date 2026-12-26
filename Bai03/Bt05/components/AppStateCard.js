
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { Feather } from '@expo/vector-icons';

import { COLORS } from '../constants/theme';

const APP_STATES = {
  active: {
    title: 'ACTIVE',
    description: 'Đang hoạt động',
    color: COLORS.primary,
    icon: 'smartphone',
  },

  background: {
    title: 'BACKGROUND',
    description: 'Đang chạy nền',
    color: COLORS.amber,
    icon: 'layers',
  },

  inactive: {
    title: 'INACTIVE',
    description: 'Tạm thời không hoạt động',
    color: COLORS.amber,
    icon: 'pause-circle',
  },

  unknown: {
    title: 'UNKNOWN',
    description: 'Chưa xác định',
    color: COLORS.muted,
    icon: 'help-circle',
  },
};

export default function AppStateCard({ appState }) {
  const current =
    APP_STATES[appState] || APP_STATES.unknown;

  return (
    <View style={styles.card}>

      <View style={styles.topRow}>

        <View style={[
          styles.iconBox,
          {
            backgroundColor: current.color + '15',
            borderColor: current.color + '35',
          },
        ]}>
          <Feather
            name={current.icon}
            size={24}
            color={current.color}
          />
        </View>

        <View style={[
          styles.dot,
          {
            backgroundColor: current.color,
          },
        ]} />

      </View>

      <Text style={styles.label}>
        02 / APP STATE
      </Text>

      <Text
        style={[
          styles.value,
          { color: current.color },
        ]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {current.title}
      </Text>

      <Text style={styles.description}>
        {current.description}
      </Text>

      <View style={styles.footer}>

        <Feather
          name="activity"
          size={12}
          color={COLORS.dim}
        />

        <Text style={styles.apiLabel}>
          APPSTATE API
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    flex: 1,
    minWidth: 0,
    minHeight: 175,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 15,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  iconBox: {
    width: 43,
    height: 43,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  label: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginTop: 13,
  },

  value: {
    fontSize: 22,
    fontWeight: '900',
    marginTop: 8,
  },

  description: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 5,
    marginBottom: 12,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
    marginTop: 'auto',
  },

  apiLabel: {
    color: COLORS.dim,
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.5,
  },

});
