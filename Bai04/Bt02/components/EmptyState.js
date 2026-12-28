import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import LinedPaper from './LinedPaper';

const font = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  web: 'Arial, sans-serif',
  default: 'sans-serif',
});

export default function EmptyState({
  theme,
  filtered = false,
  blocked = false,
  onAdd,
  onReset,
  onOpenData,
}) {
  const action = blocked
    ? onOpenData
    : filtered
      ? onReset
      : onAdd;

  const title = blocked
    ? 'Không đọc được sổ tay'
    : filtered
      ? 'Không tìm thấy ghi chú'
      : 'Một trang giấy mới';

  const description = blocked
    ? 'Dữ liệu chưa bị ghi đè. Hãy thử đọc lại hoặc khôi phục từ bản sao lưu.'
    : filtered
      ? 'Thử từ khóa hoặc danh mục khác.'
      : 'Bắt đầu ghi lại những điều đáng nhớ của riêng bạn.';

  return (
    <LinedPaper
      theme={theme}
      lines={18}
      lineHeight={28}
    >
      <View style={styles.container}>
        <View style={[
          styles.icon,
          { backgroundColor: theme.primarySoft },
        ]}>
          <Ionicons
            name={
              blocked
                ? 'warning-outline'
                : filtered
                  ? 'search-outline'
                  : 'book-outline'
            }
            size={42}
            color={
              blocked
                ? theme.danger
                : theme.primary
            }
          />
        </View>

        <Text style={[
          styles.title,
          { color: theme.text },
        ]}>
          {title}
        </Text>

        <Text style={[
          styles.description,
          { color: theme.textSecondary },
        ]}>
          {description}
        </Text>

        {action && (
          <TouchableOpacity
            accessibilityRole="button"
            onPress={action}
            style={[
              styles.button,
              {
                backgroundColor: theme.primary,
              },
            ]}
          >
            <Ionicons
              name={
                blocked
                  ? 'archive-outline'
                  : filtered
                    ? 'refresh-outline'
                    : 'create-outline'
              }
              size={19}
              color={theme.background}
            />

            <Text style={[
              styles.buttonText,
              { color: theme.background },
            ]}>
              {blocked
                ? 'Mở quản lý dữ liệu'
                : filtered
                  ? 'Đặt lại bộ lọc'
                  : 'Bắt đầu viết'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </LinedPaper>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 24,
  },

  icon: {
    width: 78,
    height: 78,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  title: {
    fontFamily: font,
    fontSize: 20,
    lineHeight: 30,
    textAlign: 'center',
    fontWeight: '700',
  },

  description: {
    fontFamily: font,
    fontSize: 13,
    lineHeight: 23,
    textAlign: 'center',
    marginVertical: 12,
  },

  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    padding: 13,
    minHeight: 44,
    borderRadius: 6,
  },

  buttonText: {
    fontFamily: font,
    fontSize: 12,
    lineHeight: 21,
    fontWeight: '700',
    flexShrink: 1,
  },
});