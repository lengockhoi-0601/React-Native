import React, { useRef } from 'react';

import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function ActionButton({
  title,
  onPress,
  disabled = false,
  running = false,
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const animate = value => {
    Animated.spring(scale, {
      toValue: value,
      speed: 22,
      bounciness: 5,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  };

  return (
    <Animated.View
      style={{ transform: [{ scale }] }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={title}
        disabled={disabled}
        onPress={onPress}
        onPressIn={() => animate(0.96)}
        onPressOut={() => animate(1)}
        style={[
          styles.button,
          running && styles.running,
          disabled && styles.completed,
        ]}
      >
        <View style={styles.inner}>
          <Text style={styles.icon}>
            {disabled ? '✓' : running ? 'Ⅱ' : '▶'}
          </Text>

          <Text style={styles.title}>
            {title}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#50362B',
    borderRadius: 9,
    padding: 5,
    borderWidth: 1,
    borderColor: '#9A744D',
  },

  inner: {
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#C9A57466',
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  running: {
    backgroundColor: '#8A653F',
  },

  completed: {
    backgroundColor: '#59694F',
    borderColor: '#59694F',
  },

  icon: {
    fontSize: 14,
    color: '#E8D0A6',
  },

  title: {
    color: '#F6ECDC',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});