import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function BottomNavigation({
  activeTab,
  onChangeTab,
  onAdd,
  colors,
}) {
  const tabs = [
    {
      id: 'home',
      label: 'Trang chủ',
      icon: 'home-outline',
      activeIcon: 'home',
    },
    {
      id: 'important',
      label: 'Quan trọng',
      icon: 'star-outline',
      activeIcon: 'star',
    },
    { id: 'add' },
    {
      id: 'categories',
      label: 'Danh mục',
      icon: 'folder-outline',
      activeIcon: 'folder',
    },
    {
      id: 'profile',
      label: 'Cá nhân',
      icon: 'person-outline',
      activeIcon: 'person',
    },
  ];

  return (
    <View style={[
      styles.container,
      {
        backgroundColor: colors.surface,
        borderTopColor: colors.border,
      },
    ]}>
      {tabs.map((tab) => {
        if (tab.id === 'add') {
          return (
            <TouchableOpacity
              key={tab.id}
              onPress={onAdd}
              accessibilityLabel="Thêm ghi chú"
              style={styles.addButton}
            >
              <Ionicons
                name="add"
                size={30}
                color="#F5D77E"
              />
            </TouchableOpacity>
          );
        }

        const active = activeTab === tab.id;

        return (
          <TouchableOpacity
            key={tab.id}
            onPress={() => onChangeTab(tab.id)}
            style={styles.tab}
          >
            <Ionicons
              name={active
                ? tab.activeIcon
                : tab.icon}
              size={22}
              color={active
                ? colors.text
                : colors.secondary}
            />

            <Text style={[
              styles.label,
              {
                color: active
                  ? colors.text
                  : colors.secondary,
                fontWeight: active ? '800' : '500',
              },
            ]}>
              {tab.label}
            </Text>

            <View style={[
              styles.indicator,
              {
                backgroundColor: active
                  ? colors.primary
                  : 'transparent',
              },
            ]}/>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 13,
    borderTopWidth: 1,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 5,
  },
  label: {
    fontSize: 9,
  },
  indicator: {
    width: 16,
    height: 2,
    borderRadius: 2,
  },
  addButton: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: '#17283E',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
  },
});