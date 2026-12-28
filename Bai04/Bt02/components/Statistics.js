import React, { useMemo } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import {
  getNoteStatistics,
} from '../utils/helpers';

// KHOI NOTEBOOK - SIGNATURE EDITION
// Component: Writing Statistics

const font = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  web: 'Arial, sans-serif',
  default: 'sans-serif',
});

function formatNumber(value) {
  return Number(value || 0)
    .toLocaleString('vi-VN');
}

export default function Statistics({
  theme,
  notes = [],
}) {
  const stats = useMemo(
    () => getNoteStatistics(notes),
    [notes]
  );

  const mostUsed = [...stats.categoryStats]
    .sort((a, b) => b.count - a.count)[0];

  const averageWords = stats.total
    ? Math.round(stats.totalWords / stats.total)
    : 0;

  const usedCategories =
    stats.categoryStats.filter(
      (item) => item.count > 0
    ).length;

  const cards = [
    {
      label: 'Tổng ghi chú',
      value: stats.total,
      icon: 'book-outline',
      color: '#5685C9',
    },
    {
      label: 'Đã ghim',
      value: stats.pinned,
      icon: 'pin-outline',
      color: '#B88A24',
    },
    {
      label: 'Tổng số từ',
      value: stats.totalWords,
      icon: 'text-outline',
      color: '#42966B',
    },
    {
      label: 'Viết hôm nay',
      value: stats.today,
      icon: 'calendar-outline',
      color: '#CC7897',
    },
    {
      label: 'Tổng ký tự',
      value: stats.totalCharacters,
      icon: 'document-text-outline',
      color: '#9270C5',
    },
    {
      label: 'Thùng rác',
      value: stats.trash,
      icon: 'trash-outline',
      color: '#D98242',
    },
  ];

  return (
    <View style={styles.container}>

      {/* HEADER */}

      <Text
        style={[
          styles.eyebrow,
          { color: theme.textSecondary },
        ]}
      >
        WRITING INSIGHTS / JOURNAL REPORT
      </Text>

      <Text
        style={[
          styles.heading,
          { color: theme.text },
        ]}
      >
        Thống kê sổ tay
      </Text>

      <Text
        style={[
          styles.description,
          { color: theme.textSecondary },
        ]}
      >
        Nhìn lại hành trình viết của bạn.
      </Text>

      {/* OVERVIEW CARDS */}

      <View style={styles.grid}>
        {cards.map((item) => (
          <View
            key={item.label}
            style={[
              styles.statCard,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
            ]}
          >
            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor:
                    item.color + '20',
                },
              ]}
            >
              <Ionicons
                name={item.icon}
                size={23}
                color={item.color}
              />
            </View>

            <Text
              style={[
                styles.value,
                { color: theme.text },
              ]}
            >
              {formatNumber(item.value)}
            </Text>

            <Text
              style={[
                styles.statLabel,
                { color: theme.textSecondary },
              ]}
            >
              {item.label}
            </Text>

            <View
              style={[
                styles.cardAccent,
                { backgroundColor: item.color },
              ]}
            />
          </View>
        ))}
      </View>

      {/* CATEGORY STATISTICS */}

      <View
        style={[
          styles.panel,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        <Text
          style={[
            styles.sectionTitle,
            { color: theme.text },
          ]}
        >
          Phân bố danh mục
        </Text>

        <Text
          style={[
            styles.description,
            { color: theme.textSecondary },
          ]}
        >
          CATEGORY DISTRIBUTION
        </Text>

        {/* STACKED BAR CHART */}

        <View
          style={[
            styles.stackedBar,
            { backgroundColor: theme.border },
          ]}
        >
          {stats.total > 0 &&
            stats.categoryStats
              .filter((item) => item.count > 0)
              .map((item) => (
                <View
                  key={item.id}
                  style={{
                    flex: item.count,
                    backgroundColor: item.color,
                  }}
                />
              ))}
        </View>

        <Text
          style={[
            styles.description,
            {
              color: theme.textSecondary,
              marginBottom: 17,
            },
          ]}
        >
          {usedCategories}/
          {stats.categoryStats.length}
          {' danh mục đang sử dụng'}
        </Text>

        {/* CATEGORY BAR CHART */}

        {stats.categoryStats.map((item) => {
          const percentage = stats.total
            ? (item.count / stats.total) * 100
            : 0;

          return (
            <View
              key={item.id}
              style={styles.categoryRow}
            >
              <View style={styles.categoryHeader}>
                <Ionicons
                  name={item.icon}
                  size={18}
                  color={item.color}
                />

                <Text
                  style={[
                    styles.categoryName,
                    { color: theme.text },
                  ]}
                >
                  {item.name}
                </Text>

                <Text
                  style={[
                    styles.categoryValue,
                    { color: theme.textSecondary },
                  ]}
                >
                  {item.count} trang
                  {' · '}
                  {Math.round(percentage)}%
                </Text>
              </View>

              <View
                style={[
                  styles.progressTrack,
                  {
                    backgroundColor:
                      theme.surfaceSecondary,
                  },
                ]}
              >
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${percentage}%`,
                      backgroundColor: item.color,
                    },
                  ]}
                />
              </View>
            </View>
          );
        })}
      </View>

      {/* WRITING INSIGHTS */}

      <View
        style={[
          styles.panel,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        <Text
          style={[
            styles.sectionTitle,
            { color: theme.text },
          ]}
        >
          Thói quen viết
        </Text>

        <Text
          style={[
            styles.description,
            { color: theme.textSecondary },
          ]}
        >
          YOUR WRITING JOURNEY
        </Text>

        {[
          {
            icon: 'analytics-outline',
            label: 'Trung bình mỗi ghi chú',
            value: `${formatNumber(averageWords)} từ`,
          },
          {
            icon: 'star-outline',
            label: 'Danh mục viết nhiều nhất',
            value: mostUsed?.count
              ? mostUsed.name
              : 'Chưa có',
          },
          {
            icon: 'create-outline',
            label: 'Cập nhật hôm nay',
            value: `${stats.updatedToday} trang`,
          },
          {
            icon: 'folder-open-outline',
            label: 'Danh mục đang sử dụng',
            value: `${usedCategories}/${stats.categoryStats.length}`,
          },
        ].map((item) => (
          <View
            key={item.label}
            style={[
              styles.insightRow,
              { borderBottomColor: theme.border },
            ]}
          >
            <Ionicons
              name={item.icon}
              size={21}
              color={theme.primary}
            />

            <Text
              style={[
                styles.insightLabel,
                { color: theme.textSecondary },
              ]}
            >
              {item.label}
            </Text>

            <Text
              style={[
                styles.insightValue,
                { color: theme.text },
              ]}
            >
              {item.value}
            </Text>
          </View>
        ))}
      </View>

      {/* EMPTY STATISTICS */}

      {stats.total === 0 && (
        <View
          style={[
            styles.emptyInfo,
            {
              backgroundColor: theme.primarySoft,
              borderLeftColor: theme.primary,
            },
          ]}
        >
          <Ionicons
            name="information-circle-outline"
            size={22}
            color={theme.primary}
          />

          <Text
            style={[
              styles.emptyText,
              { color: theme.primary },
            ]}
          >
            Hãy tạo ghi chú đầu tiên để bắt đầu
            theo dõi hành trình viết của bạn.
          </Text>
        </View>
      )}

      <Text
        style={[
          styles.signature,
          { color: theme.textSecondary },
        ]}
      >
        Small pages, meaningful progress.
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: 12,
  },

  eyebrow: {
    fontFamily: font,
    fontSize: 9,
    lineHeight: 17,
    letterSpacing: 1.1,
  },

  heading: {
    fontFamily: font,
    fontSize: 27,
    lineHeight: 40,
    fontWeight: '700',
  },

  description: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 20,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
    marginVertical: 20,
  },

  statCard: {
    width: '48.5%',
    minHeight: 130,
    borderWidth: 1,
    borderRadius: 7,
    padding: 14,
    overflow: 'hidden',
  },

  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },

  value: {
    fontFamily: font,
    fontSize: 27,
    lineHeight: 40,
    fontWeight: '700',
    marginTop: 5,
  },

  statLabel: {
    fontFamily: font,
    fontSize: 12,
    lineHeight: 21,
  },

  cardAccent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
  },

  panel: {
    borderWidth: 1,
    borderRadius: 7,
    padding: 16,
    marginBottom: 17,
  },

  sectionTitle: {
    fontFamily: font,
    fontSize: 18,
    lineHeight: 29,
    fontWeight: '700',
  },

  stackedBar: {
    flexDirection: 'row',
    height: 23,
    borderRadius: 5,
    overflow: 'hidden',
    marginTop: 18,
    marginBottom: 8,
  },

  categoryRow: {
    marginBottom: 17,
  },

  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 8,
  },

  categoryName: {
    flex: 1,
    fontFamily: font,
    fontSize: 13,
    lineHeight: 21,
    fontWeight: '600',
  },

  categoryValue: {
    fontFamily: font,
    fontSize: 10,
    lineHeight: 19,
  },

  progressTrack: {
    height: 9,
    borderRadius: 5,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    borderRadius: 5,
  },

  insightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    borderBottomWidth: 1,
    paddingVertical: 15,
  },

  insightLabel: {
    flex: 1,
    fontFamily: font,
    fontSize: 12,
    lineHeight: 21,
  },

  insightValue: {
    flexShrink: 1,
    fontFamily: font,
    fontSize: 12,
    lineHeight: 21,
    fontWeight: '700',
    textAlign: 'right',
  },

  emptyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 3,
    padding: 14,
    borderRadius: 5,
    gap: 9,
  },

  emptyText: {
    flex: 1,
    fontFamily: font,
    fontSize: 12,
    lineHeight: 21,
  },

  signature: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 20,
    fontStyle: 'italic',
    textAlign: 'center',
    marginVertical: 15,
  },
});