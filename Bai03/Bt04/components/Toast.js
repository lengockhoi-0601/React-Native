import React, { useEffect, useRef } from 'react';
import { Animated, Text, View, Pressable, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Toast({ toast, theme, onDismiss }) {
  const progress = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!toast) return;
    progress.setValue(0);
    const animation = Animated.timing(progress, { toValue: 1, duration: 200, useNativeDriver: Platform.OS !== 'web' });
    animation.start();
    return () => animation.stop();
  }, [toast, progress]);
  if (!toast) return null;
  const color = toast.type === 'error' ? theme.danger : theme.success;
  return (
    <Animated.View style={[styles.wrapper, { opacity: progress, transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [-10, 0] }) }] }]} pointerEvents="box-none">
      <View accessibilityLiveRegion="polite" style={[styles.toast, { backgroundColor: theme.surface, borderColor: theme.border, borderLeftColor: color }]}>
        <Ionicons name={toast.type === 'error' ? 'alert-circle' : 'checkmark-circle'} size={24} color={color} />
        <Text style={[styles.message, { color: theme.text }]}>{toast.message}</Text>
        <Pressable onPress={onDismiss} accessibilityRole="button" accessibilityLabel="Đóng thông báo" hitSlop={8}><Ionicons name="close" size={19} color={theme.muted} /></Pressable>
      </View>
    </Animated.View>
  );
}
const styles = StyleSheet.create({
  wrapper: { position: 'absolute', top: 12, left: 15, right: 15, zIndex: 100, elevation: 12, alignItems: 'flex-end' },
  toast: { width: '100%', maxWidth: 395, borderRadius: 15, borderWidth: 1, borderLeftWidth: 4, padding: 13, flexDirection: 'row', alignItems: 'center', gap: 11, shadowColor: '#111226', shadowOpacity: 0.14, shadowRadius: 13, shadowOffset: { width: 0, height: 5 }, elevation: 6 },
  message: { fontSize: 13, lineHeight: 19, flex: 1, fontWeight: '600' },
});