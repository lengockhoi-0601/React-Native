
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import PolaroidCard from './PolaroidCard';

export default function MemoryGallery({
  history,
  theme,
  onRestore,
  onCopy,
  onDelete,
  onClearHistory,
  onScrollTop,
  storageStatus,
  busy,
}) {
  const storageMessage = {
    loading: 'Đang đọc dữ liệu...',
    saving: 'Đang lưu bộ sưu tập...',
    saved: 'Lịch sử được lưu trên thiết bị',
    error: 'Không thể lưu hoặc đọc dữ liệu',
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text
          style={[
            styles.heading,
            { color: theme.text },
          ]}
        >
          03 / Bộ sưu tập văn bản
        </Text>

        {history.length > 0 && (
          <Pressable
            accessibilityRole="button"
            disabled={busy}
            onPress={onClearHistory}
            hitSlop={8}
          >
            <Text
              style={[
                styles.clear,
                { color: theme.roseText },
              ]}
            >
              Xóa tất cả
            </Text>
          </Pressable>
        )}
      </View>

      <Text
        style={[
          styles.description,
          { color: theme.muted },
        ]}
      >
        Lưu giữ những câu chữ mang dấu ấn của bạn.
      </Text>

      <View
        style={[
          styles.storage,
          { backgroundColor: theme.card },
        ]}
      >
        <Ionicons
          name={
            storageStatus === 'error'
              ? 'alert-circle-outline'
              : storageStatus === 'saved'
                ? 'checkmark-circle-outline'
                : 'time-outline'
          }
          size={17}
          color={
            storageStatus === 'error'
              ? theme.roseText
              : theme.greenText
          }
        />

        <Text
          style={[
            styles.storageText,
            { color: theme.muted },
          ]}
        >
          {storageMessage[storageStatus]}
        </Text>
      </View>

      {history.length === 0 ? (
        <View
          style={[
            styles.empty,
            {
              borderColor: theme.border,
              backgroundColor: theme.surface,
            },
          ]}
        >
          <Ionicons
            name="albums-outline"
            size={36}
            color={theme.muted}
          />

          <Text
            style={[
              styles.emptyTitle,
              { color: theme.text },
            ]}
          >
            Bộ sưu tập đang trống
          </Text>

          <Text
            style={[
              styles.emptyText,
              { color: theme.muted },
            ]}
          >
            Sao chép văn bản để tạo thẻ Polaroid
            đầu tiên.
          </Text>
        </View>
      ) : (
        <View style={styles.grid}>
          {history.map((item) => (
            <PolaroidCard
              key={item.id}
              item={item}
              theme={theme}
              onRestore={onRestore}
              onCopy={onCopy}
              onDelete={onDelete}
              busy={busy}
            />
          ))}
        </View>
      )}

      <View style={styles.bottom}>
        <Text
          style={[
            styles.brand,
            { color: theme.muted },
          ]}
        >
          TEXT CAPTURE COLLECTION
        </Text>

        <Text
          style={[
            styles.counter,
            { color: theme.muted },
          ]}
        >
          {String(history.length).padStart(2, '0')}
          {' / 06 VĂN BẢN'}
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={onScrollTop}
        style={({ pressed }) => [
          styles.topButton,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
            opacity: pressed ? 0.6 : 1,
          },
        ]}
      >
        <Ionicons
          name="arrow-up-outline"
          size={18}
          color={theme.text}
        />

        <Text
          style={[
            styles.topText,
            { color: theme.text },
          ]}
        >
          Quay lại soạn thảo
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 26,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heading: {
    fontSize: 16,
    fontWeight: '700',
    flexShrink: 1,
    marginRight: 8,
  },
  clear: {
    fontSize: 11,
    fontWeight: '600',
  },
  description: {
    fontSize: 12,
    marginTop: 7,
    marginBottom: 12,
  },
  storage: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 11,
    borderRadius: 8,
    marginBottom: 15,
  },
  storageText: {
    flex: 1,
    fontSize: 11,
    marginLeft: 7,
  },
  empty: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 10,
    alignItems: 'center',
    padding: 25,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 12,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 11,
    lineHeight: 18,
    marginTop: 7,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  bottom: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  brand: {
    fontSize: 8,
    letterSpacing: 0.8,
  },
  counter: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.8,
  },
  topButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 12,
    padding: 13,
    marginTop: 20,
  },
  topText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 8,
  },
});
