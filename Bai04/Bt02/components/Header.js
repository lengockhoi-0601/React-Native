import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import SpiralBinding from './SpiralBinding';
import LinedPaper from './LinedPaper';

import {
  formatDate,
  getGreeting,
} from '../utils/helpers';

const font = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  web: 'Arial, sans-serif',
  default: 'sans-serif',
});

export default function Header({
  theme,
  dark,
  onToggleTheme,
  total = 0,
  pinned = 0,
  today = 0,
  busy = false,
}) {
  const metrics = [
    {
      label: 'Trang viết',
      value: total,
      icon: 'book-outline',
    },
    {
      label: 'Đã ghim',
      value: pinned,
      icon: 'pin-outline',
    },
    {
      label: 'Hôm nay',
      value: today,
      icon: 'calendar-outline',
    },
  ];

  return (
    <View style={styles.container}>

      <View style={styles.top}>
        <View style={[
          styles.logo,
          { backgroundColor: theme.primary },
        ]}>
          <Ionicons
            name="book-outline"
            size={25}
            color={theme.background}
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={[
            styles.brand,
            { color: theme.text },
          ]}>
            Khoi Notebook
          </Text>

          <Text style={[
            styles.edition,
            { color: theme.textSecondary },
          ]}>
            SIGNATURE EDITION · V2.0
          </Text>
        </View>

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={
            dark
              ? 'Bật chế độ sáng'
              : 'Bật chế độ tối'
          }
          disabled={busy}
          onPress={onToggleTheme}
          style={[
            styles.themeButton,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
            },
          ]}
        >
          <Ionicons
            name={
              dark
                ? 'sunny-outline'
                : 'moon-outline'
            }
            size={23}
            color={theme.primary}
          />
        </TouchableOpacity>
      </View>

      <View style={[
        styles.cover,
        {
          backgroundColor: theme.cover,
          borderColor: theme.border,
        },
      ]}>
        <View style={styles.coverTop}>
          <Text style={[
            styles.caption,
            { color: theme.textSecondary },
          ]}>
            SỔ TAY CÁ NHÂN
          </Text>

          <Text style={[
            styles.caption,
            { color: theme.textSecondary },
          ]}>
            {formatDate(new Date())}
          </Text>
        </View>

        <SpiralBinding
          theme={theme}
          count={9}
        />

        <LinedPaper
          theme={theme}
          lines={18}
          lineHeight={30}
          style={{ margin: 5 }}
        >
          <Text style={[
            styles.greeting,
            { color: theme.primary },
          ]}>
            {getGreeting()}, Khôi!
          </Text>

          <Text style={[
            styles.title,
            { color: theme.text },
          ]}>
            Những trang viết
            {'\n'}của Khôi.
          </Text>

          <Text style={[
            styles.quote,
            { color: theme.textSecondary },
          ]}>
            Mỗi ngày, một câu chuyện mới.
          </Text>

          <View style={styles.metrics}>
            {metrics.map(item => (
              <View
                key={item.label}
                style={[
                  styles.metric,
                  {
                    backgroundColor:
                      theme.surfaceSecondary,
                    borderColor: theme.border,
                  },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={17}
                  color={theme.primary}
                />

                <Text style={[
                  styles.value,
                  { color: theme.text },
                ]}>
                  {item.value}
                </Text>

                <Text style={[
                  styles.small,
                  {
                    color: theme.textSecondary,
                  },
                ]}>
                  {item.label}
                </Text>
              </View>
            ))}
          </View>
        </LinedPaper>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },

  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 18,
  },

  logo: {
    width: 45,
    height: 48,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  brand: {
    fontFamily: font,
    fontSize: 20,
    lineHeight: 29,
    fontWeight: '700',
  },

  edition: {
    fontFamily: font,
    fontSize: 9,
    lineHeight: 16,
    letterSpacing: 1,
  },

  themeButton: {
    width: 44,
    height: 44,
    borderWidth: 1,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cover: {
    borderWidth: 1,
    borderRadius: 10,
    overflow: 'hidden',
  },

  coverTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    padding: 12,
    gap: 8,
  },

  caption: {
    fontFamily: font,
    fontSize: 10,
    lineHeight: 17,
    fontWeight: '600',
  },

  greeting: {
    fontFamily: font,
    fontSize: 13,
    lineHeight: 22,
    marginBottom: 8,
  },

  title: {
    fontFamily: font,
    fontSize: 27,
    lineHeight: 39,
    fontWeight: '700',
    letterSpacing: 0,
    paddingVertical: 2,
  },

  quote: {
    fontFamily: font,
    fontSize: 13,
    lineHeight: 23,
    fontStyle: 'italic',
    marginTop: 8,
  },

  metrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 18,
  },

  metric: {
    flexGrow: 1,
    flexBasis: 66,
    borderWidth: 1,
    borderRadius: 5,
    padding: 8,
    alignItems: 'flex-start',
    gap: 3,
  },

  value: {
    fontFamily: font,
    fontSize: 21,
    lineHeight: 29,
    fontWeight: '700',
  },

  small: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 18,
  },
});