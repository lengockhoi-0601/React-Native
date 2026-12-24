
import React from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { brands } from '../data/products';

export default function FilterBar({
  theme,
  search,
  onSearch,
  brand,
  onBrand,
  count,
  columns,
  onlyFavorites,
  onReset,
}) {
  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.kicker,
          { color: theme.accent },
        ]}
      >
        01 / THE COLLECTION
      </Text>

      <Text
        style={[
          styles.heading,
          { color: theme.text },
        ]}
      >
        FUTURE{'\n'}CLASSICS.
      </Text>

      <Text style={[styles.description, { color: theme.muted }]}>
        Sáu biểu tượng. Một phong cách riêng.
      </Text>

      <View
        style={[
          styles.searchBox,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        <Text style={[styles.searchIcon, { color: theme.text }]}>
          ⌕
        </Text>

        <TextInput
          value={search}
          onChangeText={onSearch}
          placeholder="Tìm kiếm sneaker..."
          placeholderTextColor={theme.muted}
          autoCorrect={false}
          style={[
            styles.input,
            { color: theme.text },
          ]}
        />

        {search.length > 0 && (
          <Pressable
            onPress={() => onSearch('')}
            accessibilityLabel="Xóa tìm kiếm"
          >
            <Text style={{ color: theme.text, fontSize: 22 }}>
              ×
            </Text>
          </Pressable>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
      >
        {brands.map((item) => {
          const active = item === brand;

          return (
            <Pressable
              key={item}
              onPress={() => onBrand(item)}
              style={[
                styles.filter,
                {
                  borderColor: theme.border,
                  backgroundColor: active
                    ? theme.accent
                    : theme.surface,
                },
              ]}
            >
              <Text
                style={{
                  fontSize: 10,
                  fontWeight: '900',
                  color: active ? '#171717' : theme.text,
                }}
              >
                {item}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View
        style={[
          styles.info,
          { borderColor: theme.border },
        ]}
      >
        <Text style={[styles.infoText, { color: theme.text }]}>
          {String(count).padStart(2, '0')} PRODUCTS
        </Text>

        <Text style={[styles.infoText, { color: theme.text }]}>
          GRID / 0{columns}
        </Text>
      </View>

      {(onlyFavorites || brand !== 'ALL' || search !== '') && (
        <View style={styles.activeFilter}>
          <Text style={{ color: theme.muted, fontSize: 12 }}>
            {onlyFavorites
              ? 'Đang xem sản phẩm yêu thích'
              : 'Đang áp dụng bộ lọc'}
          </Text>

          <Pressable onPress={onReset}>
            <Text style={styles.reset}>
              Đặt lại ×
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },
  kicker: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
  },
  heading: {
    fontSize: 38,
    fontWeight: '900',
    letterSpacing: -2,
    marginTop: 8,
  },
  description: {
    fontSize: 14,
    marginTop: 12,
    marginBottom: 20,
  },
  searchBox: {
    borderWidth: 2,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 52,
  },
  searchIcon: {
    fontSize: 30,
  },
  input: {
    flex: 1,
    fontSize: 14,
    height: '100%',
  },
  filters: {
    gap: 8,
    paddingVertical: 16,
  },
  filter: {
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 2,
    borderBottomWidth: 2,
    paddingVertical: 13,
  },
  infoText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  activeFilter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14,
  },
  reset: {
    color: '#FF531F',
    fontWeight: '800',
    fontSize: 12,
  },
});
