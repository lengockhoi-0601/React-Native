import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../constants/theme';

export default function BrandLogo({ light = false }) {
  const color = light
    ? COLORS.goldLight
    : COLORS.primary;

  return (
    <View style={styles.brand}>
      <View style={[styles.outer, { borderColor: color }]}>
        <View style={[styles.inner, { borderColor: color }]}>
          <Text style={[styles.monogram, { color }]}>
            KB
          </Text>
        </View>
      </View>

      <View>
        <Text style={[styles.brandName, { color }]}>
          KHOI BARBER
        </Text>

        <View style={styles.taglineRow}>
          <View style={[styles.line, { backgroundColor: color }]} />

          <Text style={[styles.tagline, { color }]}>
            EST. MMXXVI
          </Text>

          <View style={[styles.line, { backgroundColor: color }]} />
        </View>
      </View>
    </View>
  );
}

export function PageHeader({ title, onBack }) {
  return (
    <View style={styles.header}>
      <Pressable
        onPress={onBack}
        accessibilityRole="button"
        accessibilityLabel="Quay lại"
        style={({ pressed }) => [
          styles.back,
          pressed && { opacity: 0.6 },
        ]}
      >
        <Ionicons
          name="arrow-back"
          size={21}
          color={COLORS.primary}
        />
      </Pressable>

      <View style={styles.headerCenter}>
        <Text style={styles.headerTitle}>
          {title}
        </Text>

        <Text style={styles.headerBrand}>
          KHOI BARBER
        </Text>
      </View>

      <View style={{ width: 43 }} />
    </View>
  );
}

export function ActionButton({
  title,
  onPress,
  disabled = false,
  outline = false,
  icon = 'arrow-forward',
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        outline && styles.outline,
        disabled && { opacity: 0.45 },
        pressed && {
          opacity: 0.8,
          transform: [{ scale: 0.985 }],
        },
      ]}
    >
      <Text
        style={[
          styles.buttonText,
          outline && { color: COLORS.primary },
        ]}
      >
        {title}
      </Text>

      {icon && (
        <Ionicons
          name={icon}
          size={19}
          color={outline ? COLORS.primary : COLORS.goldLight}
        />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },

  outer: {
    width: 47,
    height: 54,
    borderRadius: 26,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  inner: {
    width: 39,
    height: 46,
    borderRadius: 23,
    borderWidth: 0.7,
    alignItems: 'center',
    justifyContent: 'center',
  },

  monogram: {
    fontFamily: FONTS.serif,
    fontSize: 23,
    letterSpacing: -3,
    paddingRight: 3,
  },

  brandName: {
    fontFamily: FONTS.serif,
    fontSize: 19,
    fontWeight: 'bold',
    letterSpacing: 1.8,
  },

  taglineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 5,
  },

  tagline: {
    fontSize: 8,
    letterSpacing: 2,
  },

  line: {
    width: 15,
    height: 0.7,
  },

  header: {
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  back: {
    width: 43,
    height: 43,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerCenter: {
    alignItems: 'center',
    flex: 1,
  },

  headerTitle: {
    fontFamily: FONTS.serif,
    fontSize: 18,
    color: COLORS.primary,
    fontWeight: 'bold',
  },

  headerBrand: {
    fontSize: 8,
    letterSpacing: 2,
    color: COLORS.goldDark,
    marginTop: 4,
  },

  button: {
    minHeight: 56,
    paddingHorizontal: 18,
    paddingVertical: 13,
    backgroundColor: COLORS.primary,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: COLORS.gold,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },

  buttonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },

  outline: {
    backgroundColor: 'transparent',
    borderColor: COLORS.primary,
  },
});