import React, {
  useState, useEffect, useRef,
} from 'react';

import {
  View, Text, ImageBackground, Pressable,
  StyleSheet, Animated, Platform,
  useWindowDimensions,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { featuredDestinations } from '../data/destinations';
import { APP_CONFIG } from '../constants/theme';

export default function HeroCarousel({
  onPress,
  items = featuredDestinations,
  autoPlay = true,
}) {
  const { width } = useWindowDimensions();
  const desktop = width >= 1024;

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const fade = useRef(new Animated.Value(1)).current;

  const count = items.length;
  const activeIndex = count ? index % count : 0;
  const item = items[activeIndex];

  const move = (direction) => {
    if (count < 2) return;

    setIndex((previous) =>
      (previous + direction + count) % count
    );
  };

  useEffect(() => {
    if (!playing || count < 2) return;

    const timer = setInterval(() => {
      setIndex((previous) => (previous + 1) % count);
    }, APP_CONFIG.heroInterval);

    return () => clearInterval(timer);
  }, [playing, count, activeIndex]);

  useEffect(() => {
    fade.setValue(0.65);

    const animation = Animated.timing(fade, {
      toValue: 1,
      duration: 350,
      useNativeDriver: Platform.OS !== 'web',
    });

    animation.start();

    return () => animation.stop();
  }, [activeIndex, fade]);

  if (!item) return null;

  const control = (icon, action, label) => (
    <Pressable
      onPress={action}
      accessibilityLabel={label}
      style={styles.control}
    >
      <Ionicons name={icon} size={20} color="#FFFFFF"/>
    </Pressable>
  );

  return (
    <Animated.View style={{ opacity: fade }}>
      <ImageBackground
        source={{ uri: item.image }}
        resizeMode="cover"
        style={[
          styles.hero,
          { minHeight: desktop ? 430 : 355 },
        ]}
      >
        <LinearGradient
          colors={[
            'rgba(10,25,18,0.12)',
            'rgba(10,25,18,0.2)',
            'rgba(10,25,18,0.95)',
          ]}
          style={styles.overlay}
        >
          <View style={styles.top}>
            <View style={styles.badge}>
              <Ionicons
                name="compass-outline"
                size={15}
                color="#FFFFFF"
              />
              <Text style={styles.badgeText}>
                ĐIỂM ĐẾN NỔI BẬT
              </Text>
            </View>

            <Text style={styles.index}>
              {String(activeIndex + 1).padStart(2, '0')}
              {' / '}
              {String(count).padStart(2, '0')}
            </Text>
          </View>

          <View style={styles.content}>
            <Text style={styles.region}>
              {item.region?.toUpperCase() || 'VIỆT NAM'}
            </Text>

            <Text style={[
              styles.title,
              { fontSize: desktop ? 58 : 38 },
            ]}>
              {item.name}
            </Text>

            <Text style={styles.tagline}>
              {item.tagline}
            </Text>

            <Pressable
              onPress={() => onPress?.(item)}
              style={styles.button}
            >
              <Text style={styles.buttonText}>
                Khám phá điểm đến
              </Text>
              <Ionicons
                name="arrow-forward"
                size={19}
                color="#FFFFFF"
              />
            </Pressable>
          </View>

          <View style={styles.bottom}>
            <View style={styles.dots}>
              {items.map((destination, i) => (
                <Pressable
                  key={destination.id}
                  hitSlop={8}
                  onPress={() => setIndex(i)}
                  accessibilityLabel={`Banner ${i + 1}`}
                  accessibilityState={{
                    selected: i === activeIndex,
                  }}
                  style={[
                    styles.dot,
                    i === activeIndex && styles.activeDot,
                  ]}
                />
              ))}
            </View>

            <View style={styles.controls}>
              {control(
                playing ? 'pause' : 'play',
                () => setPlaying((old) => !old),
                playing ? 'Tạm dừng' : 'Tự động chuyển ảnh'
              )}

              {control(
                'chevron-back',
                () => move(-1),
                'Banner trước'
              )}

              {control(
                'chevron-forward',
                () => move(1),
                'Banner tiếp theo'
              )}
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderRadius: 26,
    overflow: 'hidden',
    backgroundColor: '#183D32',
  },
  overlay: {
    flex: 1,
    padding: 22,
    justifyContent: 'space-between',
    gap: 22,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 10,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(24,61,50,0.85)',
    padding: 9,
    borderRadius: 9,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  index: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  content: {
    gap: 9,
    maxWidth: 650,
    marginTop: 25,
  },
  region: {
    color: '#FFC095',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
  },
  title: {
    color: '#FFFFFF',
    fontWeight: '900',
    letterSpacing: -1.5,
  },
  tagline: {
    color: '#E2EBE4',
    fontSize: 15,
    lineHeight: 23,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: '#B85420',
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 17,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.45)',
  },
  activeDot: {
    width: 24,
    backgroundColor: '#E87936',
  },
  controls: {
    flexDirection: 'row',
    gap: 6,
  },
  control: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});