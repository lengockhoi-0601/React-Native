import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { SORT_OPTIONS } from '../utils/helpers';

// KHOI NOTEBOOK - SIGNATURE EDITION
// Component: Sort Menu

const font = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  web: 'Arial, sans-serif',
  default: 'sans-serif',
});

export default function SortMenu({
  theme,
  sortBy = 'newest',
  onChange,
  total = 0,
}) {
  const [expanded, setExpanded] = useState(false);

  const selected =
    SORT_OPTIONS.find(
      (item) => item.id === sortBy
    ) || SORT_OPTIONS[0];

  function handleSelect(id) {
    onChange?.(id);
    setExpanded(false);
  }

  return (
    <View style={styles.container}>

      {/* TOOLBAR */}

      <View style={styles.toolbar}>

        <View style={styles.headingBox}>
          <Text
            style={[
              styles.heading,
              { color: theme.text },
            ]}
          >
            Trang viết của tôi
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: theme.textSecondary },
            ]}
          >
            {total} trang ghi chú
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.75}
          accessibilityRole="button"
          accessibilityState={{ expanded }}
          onPress={() => setExpanded(!expanded)}
          style={[
            styles.trigger,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
            },
          ]}
        >
          <Ionicons
            name={selected.icon}
            size={17}
            color={theme.primary}
          />

          <Text
            style={[
              styles.triggerText,
              { color: theme.primary },
            ]}
          >
            {selected.name}
          </Text>

          <Ionicons
            name={
              expanded
                ? 'chevron-up'
                : 'chevron-down'
            }
            size={13}
            color={theme.primary}
          />
        </TouchableOpacity>

      </View>

      {/* SORT OPTIONS */}

      {expanded && (
        <View
          style={[
            styles.menu,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
            },
          ]}
        >
          <Text
            style={[
              styles.eyebrow,
              { color: theme.textSecondary },
            ]}
          >
            SORT YOUR PAGES
          </Text>

          {SORT_OPTIONS.map((item) => {
            const active = item.id === sortBy;

            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.75}
                accessibilityRole="button"
                accessibilityState={{
                  selected: active,
                }}
                onPress={() => handleSelect(item.id)}
                style={[
                  styles.option,
                  {
                    backgroundColor: active
                      ? theme.primarySoft
                      : 'transparent',
                  },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={18}
                  color={
                    active
                      ? theme.primary
                      : theme.textSecondary
                  }
                />

                <Text
                  style={[
                    styles.optionText,
                    {
                      color: active
                        ? theme.primary
                        : theme.text,

                      fontWeight: active
                        ? '700'
                        : '500',
                    },
                  ]}
                >
                  {item.name}
                </Text>

                {active && (
                  <Ionicons
                    name="checkmark-circle"
                    size={18}
                    color={theme.primary}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 8,
    marginBottom: 18,
  },

  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },

  headingBox: {
    flexGrow: 1,
    flexShrink: 1,
  },

  heading: {
    fontFamily: font,
    fontSize: 19,
    lineHeight: 29,
    fontWeight: '700',
  },

  subtitle: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 19,
    marginTop: 2,
  },

  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 11,
  },

  triggerText: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 18,
    fontWeight: '600',
  },

  menu: {
    borderWidth: 1,
    borderRadius: 7,
    padding: 8,
    marginTop: 10,
  },

  eyebrow: {
    fontFamily: font,
    fontSize: 9,
    lineHeight: 16,
    letterSpacing: 1.4,
    paddingHorizontal: 10,
    marginVertical: 7,
  },

  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 11,
    paddingVertical: 12,
    borderRadius: 5,
    gap: 10,
  },

  optionText: {
    flex: 1,
    fontFamily: font,
    fontSize: 13,
    lineHeight: 21,
  },
});