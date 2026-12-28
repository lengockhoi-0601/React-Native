import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES } from '../constants/theme';

export default function CategoryFilter({
  selected,
  onSelect,
  colors,
}) {
  const categories = [
    {
      name: 'Tất cả',
      icon: 'layers-outline',
      ink: colors.text,
    },
    ...CATEGORIES,
  ];

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={[
          styles.title,
          { color: colors.text },
        ]}>
          Collections
        </Text>

        <Text style={[
          styles.caption,
          { color: colors.secondary },
        ]}>
          DANH MỤC
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {categories.map((item) => {
          const active = selected === item.name;

          return (
            <TouchableOpacity
              key={item.name}
              onPress={() => onSelect(item.name)}
              style={[
                styles.chip,
                {
                  backgroundColor: active
                    ? colors.primary
                    : colors.surfaceAlt,
                },
              ]}
            >
              <Ionicons
                name={item.icon}
                size={16}
                color={active
                  ? colors.onPrimary
                  : colors.text}
              />

              <Text style={[
                styles.chipText,
                {
                  color: active
                    ? colors.onPrimary
                    : colors.text,
                },
              ]}>
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 25,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  caption: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  list: {
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 30,
    gap: 6,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
  },
});