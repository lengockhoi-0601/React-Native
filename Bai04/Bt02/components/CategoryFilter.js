import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES } from '../constants/categories';

// ==========================================
// KHOI NOTEBOOK - DIGITAL PAPER EDITION
// Component: Grid Category Index
// ==========================================

const font = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  web: 'Arial, sans-serif',
  default: 'sans-serif',
});

const GAP = 8;

export default function CategoryFilter({
  theme,
  selected = 'all',
  onSelect,
  notes = [],
}) {
  const [containerWidth, setContainerWidth] = useState(0);

  // ==========================================
  // RESPONSIVE GRID
  // ==========================================

  const columns = containerWidth >= 560
    ? 3
    : containerWidth >= 290
      ? 3
      : 2;

  const cardWidth = containerWidth > 0
    ? (containerWidth - GAP * (columns - 1)) / columns
    : '30%';

  // ==========================================
  // CATEGORY COUNTS
  // ==========================================

  const categories = [
    {
      id: 'all',
      name: 'Tất cả',
      icon: 'library-outline',
      color: theme.primary,
      background: theme.primarySoft,
      count: notes.length,
    },

    ...CATEGORIES.map((item) => ({
      ...item,
      count: notes.filter(
        (note) => note.category === item.id
      ).length,
    })),
  ];

  const activeCategory = categories.find(
    (item) => item.id === selected
  );

  const isDark = theme.background === '#191919'
    || theme.background === '#1B1E23'
    || theme.dark === true
    || theme.isDark === true;

  // ==========================================
  // RENDER COMPONENT
  // ==========================================

  return (
    <View style={styles.container}>

      {/* SECTION HEADER */}

      <View style={styles.header}>
        <View>
          <Text
            style={[
              styles.heading,
              { color: theme.text },
            ]}
          >
            Mục lục
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: theme.textSecondary },
            ]}
          >
            Sắp xếp những trang viết của bạn.
          </Text>
        </View>

        <View style={styles.indexLabel}>
          <Ionicons
            name="bookmark-outline"
            size={14}
            color={theme.textSecondary}
          />

          <Text
            style={[
              styles.eyebrow,
              { color: theme.textSecondary },
            ]}
          >
            INDEX
          </Text>
        </View>
      </View>

      {/* CATEGORY GRID */}

      <View
        style={styles.grid}
        onLayout={(event) => {
          setContainerWidth(
            event.nativeEvent.layout.width
          );
        }}
      >
        {categories.map((item) => {
          const active = selected === item.id;

          const background = isDark
            ? theme.surfaceSecondary
            : item.background;

          const accent = isDark
            ? theme.text
            : item.color;

          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel={
                `${item.name}, ${item.count} ghi chú`
              }
              accessibilityState={{
                selected: active,
              }}
              onPress={() => onSelect(item.id)}
              style={[
                styles.card,
                {
                  width: cardWidth,
                  backgroundColor: background,
                  borderColor: active
                    ? item.color
                    : theme.border,
                  shadowColor: theme.shadow,
                },
                active && styles.activeCard,
              ]}
            >

              {/* ICON AND COUNT */}

              <View style={styles.cardTop}>
                <View
                  style={[
                    styles.iconBox,
                    {
                      backgroundColor: isDark
                        ? theme.surface
                        : 'rgba(255,255,255,0.45)',
                    },
                  ]}
                >
                  <Ionicons
                    name={item.icon}
                    size={21}
                    color={accent}
                  />
                </View>

                <View
                  style={[
                    styles.countBadge,
                    {
                      backgroundColor: active
                        ? item.color
                        : isDark
                          ? theme.surface
                          : 'rgba(255,255,255,0.65)',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.count,
                      {
                        color: active
                          ? '#FFFFFF'
                          : accent,
                      },
                    ]}
                  >
                    {item.count}
                  </Text>
                </View>
              </View>

              {/* CATEGORY NAME */}

              <View style={styles.nameRow}>
                <Text
                  style={[
                    styles.name,
                    {
                      color: accent,
                      fontWeight: active
                        ? '700'
                        : '600',
                    },
                  ]}
                >
                  {item.name}
                </Text>

                {active && (
                  <Ionicons
                    name="checkmark-circle"
                    size={15}
                    color={item.color}
                  />
                )}
              </View>

              {/* PAPER TAB ACCENT */}

              <View
                style={[
                  styles.bottomLine,
                  {
                    backgroundColor: item.color,
                    opacity: active ? 1 : 0.45,
                    height: active ? 3 : 2,
                  },
                ]}
              />

            </TouchableOpacity>
          );
        })}
      </View>

      {/* INDEX FOOTER */}

      <View style={styles.footer}>
        <View style={styles.footerLeft}>
          <Ionicons
            name="list-outline"
            size={15}
            color={theme.textSecondary}
          />

          <Text
            style={[
              styles.footerText,
              { color: theme.textSecondary },
            ]}
          >
            {String(categories.length).padStart(2, '0')}
            {' danh mục'}
          </Text>
        </View>

        <Text
          style={[
            styles.footerQuote,
            { color: theme.textSecondary },
          ]}
        >
          Organize your pages.
        </Text>
      </View>

      {/* SELECTED CATEGORY */}

      <View
        style={[
          styles.selectedInfo,
          {
            backgroundColor: theme.primarySoft,
            borderLeftColor: theme.primary,
          },
        ]}
      >
        <Ionicons
          name="filter-outline"
          size={16}
          color={theme.primary}
        />

        <Text
          style={[
            styles.selectedText,
            { color: theme.primary },
          ]}
        >
          Đang xem: {activeCategory?.name || 'Tất cả'}
        </Text>

        <Text
          style={[
            styles.selectedCount,
            { color: theme.primary },
          ]}
        >
          {activeCategory?.count || 0} ghi chú
        </Text>
      </View>

    </View>
  );
}

// ==========================================
// STYLESHEET
// ==========================================

const styles = StyleSheet.create({

  container: {
    width: '100%',
    marginTop: 8,
    marginBottom: 25,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
    gap: 10,
  },

  heading: {
    fontFamily: font,
    fontSize: 20,
    lineHeight: 30,
    fontWeight: '700',
    letterSpacing: 0,
  },

  subtitle: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 19,
    marginTop: 3,
  },

  indexLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingTop: 7,
  },

  eyebrow: {
    fontFamily: font,
    fontSize: 9,
    lineHeight: 15,
    letterSpacing: 1.5,
    fontWeight: '600',
  },

  grid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GAP,
  },

  card: {
    minHeight: 94,
    borderWidth: 1,
    borderTopLeftRadius: 9,
    borderTopRightRadius: 9,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    padding: 10,
    paddingBottom: 13,
    overflow: 'hidden',
    position: 'relative',

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },

  activeCard: {
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },

  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 4,
    marginBottom: 10,
  },

  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },

  countBadge: {
    minWidth: 24,
    height: 23,
    paddingHorizontal: 5,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },

  count: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 18,
    fontWeight: '700',
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 3,
  },

  name: {
    flex: 1,
    fontFamily: font,
    fontSize: 12,
    lineHeight: 20,
    letterSpacing: 0,
  },

  bottomLine: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 13,
    marginBottom: 12,
  },

  footerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  footerText: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 19,
  },

  footerQuote: {
    fontFamily: font,
    fontSize: 10,
    lineHeight: 18,
    fontStyle: 'italic',
  },

  selectedInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 11,
    paddingVertical: 10,
    borderLeftWidth: 3,
    borderRadius: 4,
    gap: 7,
  },

  selectedText: {
    flex: 1,
    fontFamily: font,
    fontSize: 11,
    lineHeight: 19,
    fontWeight: '600',
  },

  selectedCount: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 19,
    fontWeight: '700',
  },

});