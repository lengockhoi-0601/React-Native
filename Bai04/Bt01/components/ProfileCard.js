import React, {
  useEffect,
  useRef,
} from 'react';

import {
  View,
  Text,
  Image,
  Animated,
  StyleSheet,
} from 'react-native';

const DAY_IMAGE = require('../assets/day.jpg');

const NIGHT_IMAGE = require('../assets/night.jpg');

export default function ProfileCard({
  settings,
  theme,
  scale,
  t,
}) {
  const animation = useRef(
    new Animated.Value(settings.dark ? 1 : 0)
  ).current;

  useEffect(() => {
    const transition = Animated.timing(animation, {
      toValue: settings.dark ? 1 : 0,
      duration: 500,
      useNativeDriver: true,
    });

    transition.start();

    return () => transition.stop();
  }, [settings.dark, animation]);

  const getInitials = () => {
    const words = settings.name
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (words.length === 0) {
      return '?';
    }

    if (words.length === 1) {
      return words[0][0].toUpperCase();
    }

    return (
      words[0][0] +
      words[words.length - 1][0]
    ).toUpperCase();
  };

  return (
    <View style={styles.banner}>
      {/* Ảnh ban ngày */}
      <Image
        source={DAY_IMAGE}
        style={styles.background}
        resizeMode="cover"
      />

      {/* Ảnh ban đêm */}
      <Animated.Image
        source={NIGHT_IMAGE}
        resizeMode="cover"
        style={[
          styles.background,
          { opacity: animation },
        ]}
      />

      {/* Thông tin cá nhân */}
      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {getInitials()}
          </Text>
        </View>

        <View style={styles.content}>
          <Text
            numberOfLines={1}
            style={[
              styles.name,
              {
                color: theme.text,
                fontSize: 20 * scale,
              },
            ]}
          >
            {settings.name.trim() || t.user}
          </Text>

          <Text
            style={[
              styles.studentId,
              {
                color: theme.text,
                fontSize: 13 * scale,
              },
            ]}
          >
            CDCNTT18B16
          </Text>
        </View>
      </View>

      {/* Vị trí */}
      <View style={styles.location}>
        <Text style={styles.locationText}>
          NHA TRANG · VIETNAM
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    width: '100%',
    aspectRatio: 2,
    minHeight: 165,
    borderRadius: 23,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#B9D9FA',
  },

  background: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },

  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 17,
    gap: 13,
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#075BFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.65)',
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },

  content: {
    flex: 1,
  },

  name: {
    fontWeight: '800',
    letterSpacing: -0.5,
  },

  studentId: {
    marginTop: 4,
    fontWeight: '500',
  },

  location: {
    position: 'absolute',
    bottom: 12,
    right: 13,
    backgroundColor: 'rgba(0,0,0,0.32)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  locationText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
});