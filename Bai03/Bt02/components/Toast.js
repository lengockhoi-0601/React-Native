
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Text,
  View,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Toast({
  notification,
  theme,
}) {
  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!notification) return;

    animation.setValue(0);

    const sequence = Animated.sequence([
      Animated.timing(animation, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.delay(2200),
      Animated.timing(animation, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]);

    sequence.start();

    return () => sequence.stop();
  }, [notification, animation]);

  if (!notification) return null;

  const icons = {
    success: 'checkmark-circle-outline',
    warning: 'alert-circle-outline',
    error: 'close-circle-outline',
    info: 'information-circle-outline',
  };

  const colors = {
    success: '#A8B99D',
    warning: '#E5C28A',
    error: '#E7B5A6',
    info: '#8DA9D1',
  };

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.container,
        {
          opacity: animation,
          backgroundColor: theme.surface,
          borderColor: theme.border,
          transform: [
            {
              translateY: animation.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0],
              }),
            },
          ],
        },
      ]}
    >
      <View
        style={[
          styles.icon,
          {
            backgroundColor:
              colors[notification.type] || colors.info,
          },
        ]}
      >
        <Ionicons
          name={icons[notification.type] || icons.info}
          size={25}
          color="#343B48"
        />
      </View>

      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>
          {notification.title}
        </Text>

        <Text style={[styles.message, { color: theme.muted }]}>
          {notification.message}
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 24,
    left: 18,
    right: 18,
    maxWidth: 500,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
    borderRadius: 15,
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 10,
    zIndex: 100,
  },
  icon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '800',
  },
  message: {
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4,
  },
});
