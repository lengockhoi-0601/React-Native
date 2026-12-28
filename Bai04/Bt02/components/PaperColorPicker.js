import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import {
  PAPER_COLORS,
  getPaperColor,
} from '../constants/paperColors';

// KHOI NOTEBOOK - SIGNATURE EDITION
// Component: Paper Color Picker

const font = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  web: 'Arial, sans-serif',
  default: 'sans-serif',
});

const GAP = 8;

export default function PaperColorPicker({
  theme,
  value = 'default',
  onChange,
  darkMode = false,
}) {
  const [width, setWidth] = useState(0);

  const columns = width >= 280 ? 4 : 3;

  const itemWidth = width > 0
    ? (width - GAP * (columns - 1)) / columns
    : '22%';

  const selected = getPaperColor(value);

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Ionicons
          name="color-palette-outline"
          size={19}
          color={theme.primary}
        />

        <Text
          style={[
            styles.label,
            { color: theme.text },
          ]}
        >
          Màu giấy
        </Text>

        <Text
          style={[
            styles.eyebrow,
            { color: theme.textSecondary },
          ]}
        >
          PAPER STYLE
        </Text>
      </View>

      <Text
        style={[
          styles.description,
          { color: theme.textSecondary },
        ]}
      >
        Chọn màu giấy phù hợp với câu chuyện của bạn.
      </Text>

      <View
        style={styles.grid}
        onLayout={(event) =>
          setWidth(event.nativeEvent.layout.width)
        }
      >
        {PAPER_COLORS.map((paper) => {
          const active = value === paper.id;

          return (
            <TouchableOpacity
              key={paper.id}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel={paper.name}
              accessibilityState={{
                selected: active,
              }}
              onPress={() => onChange?.(paper.id)}
              style={[
                styles.item,
                { width: itemWidth },
              ]}
            >
              <View
                style={[
                  styles.swatch,
                  {
                    backgroundColor: darkMode
                      ? paper.dark
                      : paper.light,

                    borderColor: active
                      ? theme.primary
                      : theme.border,
                  },
                ]}
              >

                {/* PAPER LINES */}

                {Array.from(
                  { length: 5 },
                  (_, index) => (
                    <View
                      key={index}
                      style={[
                        styles.paperLine,
                        {
                          top: 12 + index * 12,

                          backgroundColor: darkMode
                            ? paper.lineDark
                            : paper.lineLight,
                        },
                      ]}
                    />
                  )
                )}

                {/* LEFT MARGIN */}

                <View
                  style={[
                    styles.marginLine,
                    {
                      backgroundColor: paper.accent,
                    },
                  ]}
                />

                {active && (
                  <View
                    style={[
                      styles.check,
                      {
                        backgroundColor: theme.primary,
                      },
                    ]}
                  >
                    <Ionicons
                      name="checkmark"
                      size={13}
                      color="#FFFFFF"
                    />
                  </View>
                )}

              </View>

              <Text
                style={[
                  styles.name,
                  {
                    color: active
                      ? theme.primary
                      : theme.textSecondary,

                    fontWeight: active
                      ? '700'
                      : '500',
                  },
                ]}
              >
                {paper.name}
              </Text>

            </TouchableOpacity>
          );
        })}
      </View>

      {/* SELECTED COLOR */}

      <View
        style={[
          styles.selectedInfo,
          {
            backgroundColor: theme.primarySoft,
            borderLeftColor: theme.primary,
          },
        ]}
      >
        <View
          style={[
            styles.colorDot,
            {
              backgroundColor: selected.accent,
            },
          ]}
        />

        <Text
          style={[
            styles.selectedText,
            { color: theme.primary },
          ]}
        >
          Đang chọn: {selected.name}
        </Text>

        <Ionicons
          name="checkmark-circle-outline"
          size={17}
          color={theme.primary}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 20,
    marginBottom: 18,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  label: {
    flex: 1,
    fontFamily: font,
    fontSize: 14,
    lineHeight: 23,
    fontWeight: '700',
  },

  eyebrow: {
    fontFamily: font,
    fontSize: 9,
    lineHeight: 16,
    letterSpacing: 1.1,
  },

  description: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 19,
    marginTop: 5,
    marginBottom: 13,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GAP,
  },

  item: {
    alignItems: 'center',
    marginBottom: 5,
  },

  swatch: {
    width: '100%',
    height: 78,
    borderWidth: 2,
    borderRadius: 5,
    position: 'relative',
    overflow: 'hidden',
  },

  paperLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
  },

  marginLine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 12,
    width: 1,
    opacity: 0.6,
  },

  check: {
    position: 'absolute',
    right: 4,
    top: 4,
    width: 21,
    height: 21,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  name: {
    fontFamily: font,
    fontSize: 10,
    lineHeight: 17,
    textAlign: 'center',
    marginTop: 5,
  },

  selectedInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 11,
    borderRadius: 4,
    borderLeftWidth: 3,
    marginTop: 10,
    gap: 8,
  },

  colorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },

  selectedText: {
    flex: 1,
    fontFamily: font,
    fontSize: 11,
    lineHeight: 19,
    fontWeight: '600',
  },
});