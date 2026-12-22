import React, { useEffect, useRef } from 'react';
import {
  Animated, View, Text, Pressable,
  StyleSheet, Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useApp } from '../context/AppContext';

export default function ToastMessage() {
  const { toast, hideToast } = useApp();
  const insets = useSafeAreaInsets();

  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(15)).current;

  useEffect(() => {
    if (!toast) return;

    opacity.setValue(0);
    translateY.setValue(15);

    const animation = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: Platform.OS !== 'web',
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 220,
        useNativeDriver: Platform.OS !== 'web',
      }),
    ]);

    animation.start();

    return () => animation.stop();
  }, [toast, opacity, translateY]);

  if (!toast) return null;

  const icons = {
    success: 'checkmark-circle',
    info: 'information-circle',
    error: 'alert-circle',
    warning: 'warning',
  };

  const colors = {
    success: '#A8D5BA',
    info: '#8CBCE6',
    error: '#FF8585',
    warning: '#FFC095',
  };

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrapper,
        { bottom: insets.bottom + 85 },
      ]}
    >
      <Animated.View style={[
        styles.toast,
        {
          opacity,
          transform: [{ translateY }],
        },
      ]}>
        <Ionicons
          name={icons[toast.type] || icons.info}
          color={colors[toast.type] || colors.info}
          size={25}
        />

        <Text
          accessibilityLiveRegion="polite"
          style={styles.message}
        >
          {toast.message}
        </Text>

        <Pressable
          accessibilityLabel="Đóng thông báo"
          onPress={hideToast}
          hitSlop={8}
        >
          <Ionicons
            name="close"
            color="#DDE9E1"
            size={22}
          />
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 999,
    alignItems: 'center',
  },
  toast: {
    width: '100%',
    maxWidth: 450,
    backgroundColor: '#183D32',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 10,
  },
  message: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '700',
  },
});