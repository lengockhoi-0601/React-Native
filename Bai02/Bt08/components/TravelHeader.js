import React from 'react';
import {
  View, Text, Pressable, StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { useApp } from '../context/AppContext';
import { STUDENT } from '../constants/theme';

export default function TravelHeader({
  onMenuPress,
  onProfilePress,
  onFavoritesPress,
  title,
  subtitle,
  showGreeting = true,
}) {
  const {
    theme,
    profile,
    favoriteCount,
    isDarkMode,
    toggleTheme,
  } = useApp();

  const { width } = useWindowDimensions();
  const compact = width < 540;

  const iconButton = (icon, action, label) => (
    <Pressable
      onPress={action}
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.iconButton,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <Ionicons
        name={icon}
        size={21}
        color={theme.primary}
      />
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        {!!onMenuPress && iconButton(
          'menu-outline',
          onMenuPress,
          'Mở menu'
        )}

        <LinearGradient
          colors={['#183D32', '#102B23']}
          style={styles.logo}
        >
          <Ionicons
            name="compass"
            size={25}
            color="#FFFFFF"
          />
        </LinearGradient>

        <View style={styles.brandBox}>
          <Text
            numberOfLines={1}
            style={[
              styles.brand,
              {
                color: theme.primary,
                fontSize: compact ? 12 : 19,
              },
            ]}
          >
            {STUDENT.brand}
          </Text>

          {!compact && (
            <Text style={[
              styles.edition,
              { color: theme.muted },
            ]}>
              ULTIMATE PREMIUM 2.0
            </Text>
          )}
        </View>

        {!!onFavoritesPress && !compact && (
          <Pressable
            onPress={onFavoritesPress}
            accessibilityLabel="Danh sách yêu thích"
            style={[
              styles.iconButton,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
            ]}
          >
            <Ionicons
              name="heart-outline"
              color={theme.primary}
              size={21}
            />
            {favoriteCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {favoriteCount}
                </Text>
              </View>
            )}
          </Pressable>
        )}

        {iconButton(
          isDarkMode ? 'sunny-outline' : 'moon-outline',
          toggleTheme,
          'Đổi giao diện'
        )}

        <Pressable
          disabled={!onProfilePress}
          onPress={onProfilePress}
          accessibilityLabel="Hồ sơ cá nhân"
          style={styles.avatar}
        >
          <Text style={styles.avatarText}>
            {profile?.avatar || STUDENT.avatar}
          </Text>
        </Pressable>
      </View>

      {showGreeting && (
        <View style={styles.greeting}>
          <Text style={[
            styles.title,
            {
              color: theme.text,
              fontSize: compact ? 28 : 40,
            },
          ]}>
            {title || 'Hành trình mới đang chờ bạn.'}
          </Text>

          <Text style={[
            styles.subtitle,
            { color: theme.muted },
          ]}>
            {subtitle ||
              `Xin chào ${profile?.shortName || STUDENT.shortName}! Sẵn sàng khám phá Việt Nam?`}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 18,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logo: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandBox: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  brand: {
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  edition: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.5,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#B85420',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 13,
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    minWidth: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: '#B85420',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  greeting: {
    marginTop: 24,
    gap: 9,
  },
  title: {
    fontWeight: '900',
    letterSpacing: -1.2,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 23,
  },
});