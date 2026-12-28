import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import {
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

// KHOI NOTEBOOK - SIGNATURE EDITION
// Component: Bottom Navigation

const font = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  web: 'Arial, sans-serif',
  default: 'sans-serif',
});

const TABS = [
  {
    id: 'home',
    name: 'Sổ tay',
    icon: 'book-outline',
    activeIcon: 'book',
  },
  {
    id: 'statistics',
    name: 'Thống kê',
    icon: 'stats-chart-outline',
    activeIcon: 'stats-chart',
  },
  {
    id: 'add',
    name: 'Thêm',
    icon: 'add',
  },
  {
    id: 'data',
    name: 'Dữ liệu',
    icon: 'server-outline',
    activeIcon: 'server',
  },
  {
    id: 'settings',
    name: 'Cài đặt',
    icon: 'settings-outline',
    activeIcon: 'settings',
  },
];

export default function BottomNavigation({
  theme,
  tab = 'home',
  onChange,
  onAdd,
  disabled = false,
}) {
  const insets = useSafeAreaInsets();

  const activeTab =
    tab === 'trash' ? 'settings' : tab;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.surface,
          borderTopColor: theme.border,

          paddingBottom: Math.max(
            insets.bottom,
            8
          ),

          shadowColor: theme.shadow || '#000000',
        },
      ]}
    >
      <View style={styles.inner}>

        {TABS.map((item) => {
          const active = activeTab === item.id;
          const isAdd = item.id === 'add';

          if (isAdd) {
            return (
              <TouchableOpacity
                key={item.id}
                disabled={disabled || !onAdd}
                accessibilityRole="button"
                accessibilityLabel="Tạo ghi chú mới"
                activeOpacity={0.8}
                onPress={onAdd}
                style={styles.addItem}
              >
                <View
                  style={[
                    styles.addButton,
                    {
                      backgroundColor: theme.primary,
                      opacity: disabled ? 0.5 : 1,
                    },
                  ]}
                >
                  <Ionicons
                    name="add"
                    size={32}
                    color="#FFFFFF"
                  />
                </View>

                <Text
                  style={[
                    styles.label,
                    {
                      color: theme.primary,
                      fontWeight: '700',
                    },
                  ]}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            );
          }

          return (
            <TouchableOpacity
              key={item.id}
              disabled={disabled || !onChange}
              accessibilityRole="button"
              accessibilityLabel={item.name}
              accessibilityState={{
                selected: active,
              }}
              activeOpacity={0.75}
              onPress={() => onChange?.(item.id)}
              style={styles.item}
            >
              <View
                style={[
                  styles.iconBox,
                  {
                    backgroundColor: active
                      ? theme.primarySoft
                      : 'transparent',
                  },
                ]}
              >
                <Ionicons
                  name={
                    active
                      ? item.activeIcon
                      : item.icon
                  }
                  size={22}
                  color={
                    active
                      ? theme.primary
                      : theme.textSecondary
                  }
                />
              </View>

              <Text
                numberOfLines={1}
                style={[
                  styles.label,
                  {
                    color: active
                      ? theme.primary
                      : theme.textSecondary,

                    fontWeight: active
                      ? '700'
                      : '500',
                  },
                ]}
              >
                {item.name}
              </Text>

              <View
                style={[
                  styles.indicator,
                  {
                    backgroundColor: active
                      ? theme.primary
                      : 'transparent',
                  },
                ]}
              />
            </TouchableOpacity>
          );
        })}

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderTopWidth: 1,
    paddingTop: 7,
    paddingHorizontal: 5,

    shadowOffset: {
      width: 0,
      height: -3,
    },

    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 8,
  },

  inner: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 57,
    gap: 2,
  },

  iconBox: {
    width: 38,
    height: 33,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },

  label: {
    fontFamily: font,
    fontSize: 10,
    lineHeight: 17,
    textAlign: 'center',
    letterSpacing: 0,
  },

  indicator: {
    width: 16,
    height: 2,
    borderRadius: 2,
    marginTop: 1,
  },

  addItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },

  addButton: {
    width: 49,
    height: 49,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -13,
  },
});