import React from 'react';
import {
  View, Text, FlatList, Pressable, StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useApp } from '../context/AppContext';
import {
  categories,
  destinations,
} from '../data/destinations';

import SectionHeader from './SectionHeader';

export default function CategoryList({
  selectedCategory = 'all',
  onSelect,
}) {
  const { theme } = useApp();

  const renderItem = ({ item }) => {
    const active = item.id === selectedCategory;

    const count = item.id === 'all'
      ? destinations.length
      : destinations.filter(
          (destination) => destination.category === item.id
        ).length;

    const foreground = active
      ? theme.dark ? '#14221C' : '#FFFFFF'
      : theme.primary;

    return (
      <Pressable
        onPress={() => onSelect?.(item.id)}
        accessibilityRole="button"
        accessibilityState={{ selected: active }}
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: active
              ? theme.primary
              : theme.surface,
            borderColor: active
              ? theme.primary
              : theme.border,
            opacity: pressed ? 0.75 : 1,
          },
        ]}
      >
        <View style={[
          styles.iconBox,
          {
            backgroundColor: active
              ? 'rgba(128,128,128,0.2)'
              : theme.category,
          },
        ]}>
          <Ionicons
            name={item.icon}
            size={24}
            color={foreground}
          />
        </View>

        <Text style={[
          styles.label,
          { color: foreground },
        ]}>
          {item.name}
        </Text>

        <Text style={{
          color: active ? foreground : theme.muted,
          fontSize: 10,
        }}>
          {count} điểm đến
        </Text>
      </Pressable>
    );
  };

  return (
    <View style={{ marginBottom: 20 }}>
      <SectionHeader title="Chọn phong cách khám phá"/>

      <FlatList
        data={categories}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 12,
    paddingBottom: 5,
  },
  card: {
    minWidth: 108,
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 13,
    paddingVertical: 15,
    alignItems: 'center',
    gap: 9,
  },
  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 13,
    fontWeight: '800',
  },
});