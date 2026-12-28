import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function SettingRow({
  icon,
  color,
  title,
  description,
  theme,
  scale,
  children,
}) {
  return (
    <View style={styles.row}>
      <View
        style={[
          styles.iconBox,
          { backgroundColor: color },
        ]}
      >
        <Ionicons
          name={icon}
          size={20}
          color="#FFFFFF"
        />
      </View>

      <View style={styles.content}>
        <Text
          style={[
            styles.title,
            {
              color: theme.text,
              fontSize: 16 * scale,
            },
          ]}
        >
          {title}
        </Text>

        {description ? (
          <Text
            style={[
              styles.description,
              {
                color: theme.secondary,
                fontSize: 12 * scale,
              },
            ]}
          >
            {description}
          </Text>
        ) : null}
      </View>

      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 60,
    paddingVertical: 12,
  },

  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: {
    flex: 1,
  },

  title: {
    fontWeight: '600',
    letterSpacing: -0.2,
  },

  description: {
    marginTop: 3,
  },
});