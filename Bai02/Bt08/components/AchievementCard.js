
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

export default function AchievementCard({
  item,
  style,
}) {
  const { theme } = useApp();

  if (!item) {
    return null;
  }

  const unlocked = Boolean(item.unlocked);

  const percentage = Math.max(
    0,
    Math.min(100, Number(item.percentage) || 0)
  );

  const progressColor = unlocked
    ? theme.success
    : item.color || theme.accent;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.surface,
          borderColor: unlocked
            ? theme.success
            : theme.border,
        },
        style,
      ]}
    >
      <View style={styles.top}>
        <View
          style={[
            styles.iconBox,
            {
              backgroundColor: theme.category,
            },
          ]}
        >
          <Ionicons
            name={item.icon || 'trophy-outline'}
            color={
              unlocked
                ? progressColor
                : theme.muted
            }
            size={27}
          />
        </View>

        <Ionicons
          name={
            unlocked
              ? 'checkmark-circle'
              : 'lock-closed-outline'
          }
          color={
            unlocked
              ? theme.success
              : theme.muted
          }
          size={20}
        />
      </View>

      <Text
        style={[
          styles.name,
          { color: theme.text },
        ]}
      >
        {item.name}
      </Text>

      <Text
        style={[
          styles.description,
          { color: theme.muted },
        ]}
      >
        {item.description}
      </Text>

      <View style={styles.progressRow}>
        <Text
          style={[
            styles.status,
            {
              color: unlocked
                ? theme.success
                : theme.muted,
            },
          ]}
        >
          {unlocked
            ? 'Đã mở khóa'
            : String(item.progress || 0) +
              '/' +
              String(item.target || 1)}
        </Text>

        <Text
          style={[
            styles.status,
            { color: theme.text },
          ]}
        >
          {percentage}%
        </Text>
      </View>

      <View
        style={[
          styles.track,
          { backgroundColor: theme.category },
        ]}
      >
        <View
          style={[
            styles.progress,
            {
              width: percentage + '%',
              backgroundColor: progressColor,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 0,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    gap: 10,
  },

  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  iconBox: {
    width: 49,
    height: 49,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  name: {
    fontSize: 15,
    fontWeight: '900',
  },

  description: {
    fontSize: 12,
    lineHeight: 19,
    minHeight: 38,
  },

  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
    gap: 5,
  },

  status: {
    fontSize: 11,
    fontWeight: '800',
  },

  track: {
    height: 6,
    borderRadius: 5,
    overflow: 'hidden',
  },

  progress: {
    height: '100%',
    borderRadius: 5,
  },
});
