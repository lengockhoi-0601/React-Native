import React from 'react';

import {
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export default function TimeSlot({
  time,
  selected,
  disabled,
  onPress,
}) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      accessibilityLabel={
        disabled
          ? `${time}, không khả dụng`
          : time
      }
      style={({ pressed }) => [
        styles.slot,
        selected && styles.selected,
        disabled && styles.disabled,
        pressed && { opacity: 0.8 },
      ]}
    >
      {selected && !disabled && (
        <Ionicons
          name="checkmark-circle"
          size={14}
          color={COLORS.goldLight}
        />
      )}

      <Text style={[
        styles.text,
        selected && styles.selectedText,
        disabled && styles.disabledText,
      ]}>
        {time}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  slot: {
    width: '31%',
    minHeight: 47,
    paddingHorizontal: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  selected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.gold,
  },
  disabled: {
    backgroundColor: '#E8E3D9',
    borderColor: '#E8E3D9',
    opacity: 0.65,
  },
  text: {
    color: COLORS.primary,
    fontWeight: '500',
    fontSize: 13,
  },
  selectedText: {
    color: COLORS.goldLight,
    fontWeight: '700',
  },
  disabledText: {
    color: COLORS.muted,
    textDecorationLine: 'line-through',
  },
});