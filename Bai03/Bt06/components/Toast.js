import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function Toast({
  toast,
  onClose,
}) {
  const translateY = useRef(
    new Animated.Value(-30)
  ).current;

  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!toast) return;

    translateY.setValue(-30);
    opacity.setValue(0);

    const animation = Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 250,
        useNativeDriver: Platform.OS !== 'web',
      }),

      Animated.timing(opacity, {
        toValue: 1,
        duration: 250,
        useNativeDriver: Platform.OS !== 'web',
      }),
    ]);

    animation.start();

    const timer = setTimeout(() => {
      closeRef.current?.();
    }, toast.duration || 3500);

    return () => {
      clearTimeout(timer);
      animation.stop();
    };
  }, [toast, opacity, translateY]);

  if (!toast) return null;

  const types = {
    success: {
      icon: 'checkmark-circle-outline',
      color: '#F5D77E',
    },
    error: {
      icon: 'alert-circle-outline',
      color: '#F4C2C2',
    },
    info: {
      icon: 'information-circle-outline',
      color: '#E0E7EF',
    },
    delete: {
      icon: 'trash-outline',
      color: '#F5D77E',
    },
  };

  const current = types[toast.type] || types.info;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity,
          transform: [{ translateY }],
        },
      ]}
    >
      <View
        style={[
          styles.iconBox,
          { backgroundColor: current.color },
        ]}
      >
        <Ionicons
          name={current.icon}
          size={23}
          color="#17283E"
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>
          {toast.title}
        </Text>

        {!!toast.message && (
          <Text style={styles.message}>
            {toast.message}
          </Text>
        )}
      </View>

      {toast.action && (
        <TouchableOpacity
          onPress={() => {
            onClose?.();
            toast.action();
          }}
          style={styles.actionButton}
        >
          <Text style={styles.actionText}>
            {toast.actionLabel || 'Hoàn tác'}
          </Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        onPress={onClose}
        accessibilityLabel="Đóng thông báo"
        style={styles.closeButton}
      >
        <Ionicons
          name="close"
          size={19}
          color="#FFFFFF"
        />
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: Platform.OS === 'android' ? 45 : 20,
    left: 16,
    right: 16,
    maxWidth: 600,
    alignSelf: 'center',
    zIndex: 9999,
    elevation: 15,
    backgroundColor: '#17283E',
    borderRadius: 15,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },

  iconBox: {
    width: 39,
    height: 39,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: {
    flex: 1,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },

  message: {
    color: '#C3CDDA',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },

  actionButton: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },

  actionText: {
    color: '#F5D77E',
    fontSize: 11,
    fontWeight: '800',
  },

  closeButton: {
    padding: 4,
  },
});