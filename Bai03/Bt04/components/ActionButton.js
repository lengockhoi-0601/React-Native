import React from 'react';
import { Pressable, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ActionButton({ title, icon, theme, onPress, variant = 'primary', disabled = false, loading = false, style }) {
  const bg = variant === 'danger' ? theme.dangerBg : variant === 'solidDanger' ? theme.dangerButton : variant === 'secondary' ? theme.input : theme.button;
  const color = variant === 'danger' ? theme.danger : variant === 'secondary' ? theme.text : theme.onButton;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading} onPress={onPress}
      style={({ pressed }) => [styles.button, { backgroundColor: bg, opacity: disabled || loading ? 0.55 : pressed ? 0.8 : 1 }, style]}>
      {loading ? <ActivityIndicator size="small" color={color} /> : icon && <Ionicons name={icon} size={19} color={color} />}
      <Text style={[styles.label, { color }]}>{loading ? 'Đang xử lý…' : title}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  button: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 13, borderRadius: 13, minHeight: 48 },
  label: { fontSize: 13, fontWeight: '700', textAlign: 'center', flexShrink: 1 },
});