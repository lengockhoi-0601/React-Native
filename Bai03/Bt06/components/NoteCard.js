import React, { useRef, useEffect } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  PanResponder,
  Alert,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';

import {
  CATEGORIES,
  formatRelativeTime,
} from '../constants/theme';

const serif = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  web: 'Georgia',
});

const nativeDriver = Platform.OS !== 'web';

export default function NoteCard({
  note,
  colors,
  onEdit,
  onDelete,
  onToggleImportant,
  onToast,
}) {
  const translateX = useRef(
    new Animated.Value(0)
  ).current;

  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  const scale = useRef(
    new Animated.Value(0.96)
  ).current;

  const category = CATEGORIES.find(
    (item) => item.name === note.category
  ) || CATEGORIES[0];

  const ink = '#17283E';

  // Hiệu ứng xuất hiện
  useEffect(() => {
    const animation = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 250,
        useNativeDriver: nativeDriver,
      }),

      Animated.spring(scale, {
        toValue: 1,
        friction: 8,
        useNativeDriver: nativeDriver,
      }),
    ]);

    animation.start();

    return () => animation.stop();
  }, [opacity, scale]);

  const notify = (type, title, message) => {
    if (onToast) {
      onToast({
        type,
        title,
        message,
      });
    } else if (Platform.OS === 'web') {
      window.alert(`${title}\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  const resetPosition = () => {
    Animated.spring(translateX, {
      toValue: 0,
      friction: 7,
      tension: 70,
      useNativeDriver: nativeDriver,
    }).start();
  };

  // Xác nhận trước khi xóa
  const confirmDelete = () => {
    const message =
      `Bạn có chắc muốn xóa "${note.title}"?`;

    if (Platform.OS === 'web') {
      if (window.confirm(message)) {
        onDelete(note.id);
      }

      return;
    }

    Alert.alert(
      'Xóa ghi chú',
      message,
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => onDelete(note.id),
        },
      ]
    );
  };

  // Sao chép nội dung
  const copyNote = async () => {
    try {
      await Clipboard.setStringAsync(
        `${note.title}\n${note.content || ''}`
      );

      notify(
        'success',
        'Đã sao chép ghi chú',
        'Nội dung đã được lưu vào Clipboard.'
      );
    } catch {
      notify(
        'error',
        'Không thể sao chép',
        'Vui lòng thử lại.'
      );
    }
  };

  // Xử lý thao tác vuốt
  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, gesture) =>
      Math.abs(gesture.dx) > 12 &&
      Math.abs(gesture.dx) >
        Math.abs(gesture.dy) * 1.5,

    onPanResponderMove: (_, gesture) => {
      translateX.setValue(
        Math.max(
          -120,
          Math.min(120, gesture.dx)
        )
      );
    },

    onPanResponderRelease: (_, gesture) => {
      resetPosition();

      if (gesture.dx < -75) {
        confirmDelete();
      } else if (gesture.dx > 75) {
        onToggleImportant(note.id);
      }
    },

    onPanResponderTerminate: resetPosition,
  });

  const deleteOpacity = translateX.interpolate({
    inputRange: [-100, 0],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const importantOpacity = translateX.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          backgroundColor: colors.surfaceAlt,
          opacity,
          transform: [{ scale }],
        },
      ]}
    >
      {/* Nền thao tác xóa */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.action,
          {
            backgroundColor: colors.danger,
            opacity: deleteOpacity,
            alignItems: 'flex-end',
          },
        ]}
      >
        <View style={styles.actionContent}>
          <Ionicons
            name="trash-outline"
            size={27}
            color="#FFFFFF"
          />

          <Text style={styles.deleteText}>
            Xóa ghi chú
          </Text>
        </View>
      </Animated.View>

      {/* Nền thao tác quan trọng */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.action,
          {
            backgroundColor: '#F5D77E',
            opacity: importantOpacity,
            alignItems: 'flex-start',
          },
        ]}
      >
        <View style={styles.actionContent}>
          <Ionicons
            name={
              note.important
                ? 'star-outline'
                : 'star'
            }
            size={27}
            color={ink}
          />

          <Text style={styles.importantText}>
            {note.important
              ? 'Bỏ đánh dấu'
              : 'Quan trọng'}
          </Text>
        </View>
      </Animated.View>

      {/* Nội dung ghi chú */}
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.card,
          {
            backgroundColor: category.background,
            borderColor: note.important
              ? '#17283E'
              : 'transparent',
            transform: [{ translateX }],
          },
        ]}
      >
        <View style={styles.top}>
          <View style={styles.categoryIcon}>
            <Ionicons
              name={category.icon}
              size={18}
              color={category.ink}
            />
          </View>

          <Text
            numberOfLines={1}
            style={[
              styles.category,
              { color: category.ink },
            ]}
          >
            {category.name.toUpperCase()}
          </Text>

          <TouchableOpacity
            accessibilityLabel="Đánh dấu quan trọng"
            onPress={() =>
              onToggleImportant(note.id)
            }
            hitSlop={8}
          >
            <Ionicons
              name={
                note.important
                  ? 'star'
                  : 'star-outline'
              }
              size={22}
              color={ink}
            />
          </TouchableOpacity>
        </View>

        {note.important && (
          <View style={styles.importantBadge}>
            <Ionicons
              name="bookmark"
              size={10}
              color="#FFFFFF"
            />

            <Text style={styles.badgeText}>
              IMPORTANT
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.body}
          activeOpacity={0.75}
          onPress={() => onEdit(note)}
        >
          <Text
            numberOfLines={2}
            style={styles.title}
          >
            {note.title || 'Không có tiêu đề'}
          </Text>

          <Text
            numberOfLines={4}
            style={styles.content}
          >
            {note.content || 'Chưa có nội dung'}
          </Text>
        </TouchableOpacity>

        {/* Thời gian và thao tác */}
        <View style={styles.footer}>
          <View style={styles.timeRow}>
            <Ionicons
              name="time-outline"
              size={13}
              color="#536074"
            />

            <Text
              numberOfLines={1}
              style={styles.date}
            >
              {formatRelativeTime(
                note.updatedAt || note.createdAt
              )}
            </Text>
          </View>

          <TouchableOpacity
            onPress={copyNote}
            accessibilityLabel="Sao chép ghi chú"
            hitSlop={6}
          >
            <Ionicons
              name="copy-outline"
              size={17}
              color={ink}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={confirmDelete}
            accessibilityLabel="Xóa ghi chú"
            hitSlop={6}
          >
            <Ionicons
              name="trash-outline"
              size={18}
              color={ink}
            />
          </TouchableOpacity>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 12,
  },

  card: {
    padding: 15,
    borderRadius: 14,
    borderWidth: 1.5,
    minHeight: 215,
  },

  action: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
  },

  actionContent: {
    width: 100,
    alignItems: 'center',
    gap: 8,
  },

  deleteText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },

  importantText: {
    color: '#17283E',
    fontSize: 11,
    fontWeight: '700',
  },

  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  categoryIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#FFFFFF65',
    alignItems: 'center',
    justifyContent: 'center',
  },

  category: {
    flex: 1,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.4,
  },

  importantBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#17283E',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 5,
    marginTop: 13,
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.8,
  },

  body: {
    flex: 1,
    marginTop: 18,
    marginBottom: 18,
  },

  title: {
    fontFamily: serif,
    fontSize: 21,
    fontWeight: 'bold',
    color: '#17283E',
    lineHeight: 27,
    marginBottom: 10,
  },

  content: {
    color: '#536074',
    fontSize: 12,
    lineHeight: 20,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    borderTopWidth: 1,
    borderTopColor: '#17283E25',
    paddingTop: 12,
  },

  timeRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  date: {
    flex: 1,
    fontSize: 10,
    color: '#536074',
  },
});