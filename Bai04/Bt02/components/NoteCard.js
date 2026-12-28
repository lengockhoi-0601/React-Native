import React, { useState } from 'react';

import {
  View, Text, TouchableOpacity,
  StyleSheet, Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { getCategory } from '../constants/categories';

import {
  getPaperColor,
  getPaperStyle,
} from '../constants/paperColors';

import {
  formatDateTime,
  countWords,
} from '../utils/helpers';

const font = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  web: 'Arial, sans-serif',
  default: 'sans-serif',
});

export default function NoteCard({
  note,
  theme,
  index = 0,
  darkMode = false,
  fontSize = 16,
  showLines = true,
  onEdit,
  onDelete,
  onPin,
  onDuplicate,
  onPress,
}) {
  const [expanded, setExpanded] = useState(false);
  const [height, setHeight] = useState(84);
  const [truncated, setTruncated] = useState(false);

  if (!note) return null;

  const category = getCategory(note.category);
  const paper = getPaperColor(note.paperColor);
  const colors = getPaperStyle(paper.id, darkMode);

  const ink = darkMode ? '#F1F1F1' : '#283B50';
  const secondary = darkMode ? '#BFC6D0' : '#586574';

  const accent = darkMode
    ? theme.primary
    : theme.primaryDark;

  const content = note.content || '';
  const lineHeight = fontSize + 12;

  const long =
    truncated ||
    content.length > 140 ||
    content.split('\n').length > 4;

  function action(icon, label, handler, color = accent) {
    return handler ? (
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={() => handler(note)}
        style={styles.action}
      >
        <Ionicons name={icon} size={20} color={color} />
      </TouchableOpacity>
    ) : null;
  }

  return (
    <View style={[
      styles.card,
      {
        backgroundColor: colors.backgroundColor,
        borderColor: note.pinned
          ? theme.primary
          : theme.border,
      },
    ]}>

      <View style={styles.binding}>
        {Array.from({ length: 10 }, (_, i) => (
          <View
            key={i}
            style={[
              styles.hole,
              { backgroundColor: theme.hole },
            ]}
          />
        ))}
      </View>

      <View style={styles.inner}>
        <View style={styles.top}>
          <View style={[
            styles.tag,
            {
              backgroundColor: darkMode
                ? theme.surfaceSecondary
                : category.background,
            },
          ]}>
            <Ionicons
              name={category.icon}
              size={15}
              color={darkMode ? ink : category.color}
            />

            <Text style={[
              styles.small,
              {
                color: darkMode ? ink : category.color,
                fontWeight: '700',
              },
            ]}>
              {category.name}
            </Text>
          </View>

          <View style={{ flex: 1 }} />

          {note.pinned && (
            <Text style={[
              styles.small,
              { color: accent, fontWeight: '700' },
            ]}>
              Đã ghim
            </Text>
          )}

          {action(
            note.pinned ? 'pin' : 'pin-outline',
            note.pinned ? 'Bỏ ghim' : 'Ghim ghi chú',
            onPin
          )}
        </View>

        <TouchableOpacity
          disabled={!onEdit && !onPress}
          onPress={() => (onPress || onEdit)?.(note)}
        >
          <Text style={[
            styles.title,
            { color: ink },
          ]}>
            {note.title}
          </Text>
        </TouchableOpacity>

        <View
          onLayout={e =>
            setHeight(e.nativeEvent.layout.height)
          }
          style={styles.contentBox}
        >
          {showLines && (
            <View
              pointerEvents="none"
              style={[
                StyleSheet.absoluteFillObject,
                { overflow: 'hidden' },
              ]}
            >
              {Array.from(
                {
                  length: Math.min(
                    180,
                    Math.ceil(height / lineHeight)
                  ),
                },
                (_, i) => (
                  <View
                    key={i}
                    style={{
                      height: lineHeight,
                      borderBottomWidth: 1,
                      borderBottomColor: colors.lineColor,
                    }}
                  />
                )
              )}
            </View>
          )}

          <Text
            numberOfLines={expanded ? undefined : 4}
            onTextLayout={e => {
              if (
                !expanded &&
                Array.isArray(e.nativeEvent.lines)
              ) {
                setTruncated(
                  e.nativeEvent.lines.length >= 4
                );
              }
            }}
            style={{
              fontFamily: font,
              fontSize,
              lineHeight,
              minHeight: lineHeight * 2,
              color: ink,
            }}
          >
            {content || 'Chưa có nội dung.'}
          </Text>
        </View>

        {(long || expanded) && (
          <TouchableOpacity
            onPress={() => setExpanded(v => !v)}
            style={styles.more}
          >
            <Text style={[
              styles.small,
              { color: accent, fontWeight: '700' },
            ]}>
              {expanded ? 'Thu gọn' : 'Đọc tiếp'}
            </Text>

            <Ionicons
              name={
                expanded
                  ? 'chevron-up'
                  : 'chevron-down'
              }
              size={16}
              color={accent}
            />
          </TouchableOpacity>
        )}

        <View style={styles.meta}>
          <Text style={[
            styles.small,
            { color: secondary },
          ]}>
            {formatDateTime(note.updatedAt)}
          </Text>

          <Text style={[
            styles.small,
            { color: secondary },
          ]}>
            {countWords(content)} từ · {content.length} ký tự
          </Text>
        </View>

        <Text
          selectable
          style={[
            styles.small,
            { color: secondary },
          ]}
        >
          Mã: {note.id}
        </Text>

        <View style={[
          styles.footer,
          { borderTopColor: colors.lineColor },
        ]}>
          <View style={{ flex: 1, minWidth: 70 }}>
            <Text style={[
              styles.small,
              {
                color: accent,
                fontWeight: '600',
              },
            ]}>
              {paper.name} · Trang {index + 1}
            </Text>
          </View>

          <View style={styles.actions}>
            {action(
              'copy-outline',
              'Sao chép ghi chú',
              onDuplicate
            )}

            {action(
              'create-outline',
              'Chỉnh sửa ghi chú',
              onEdit
            )}

            {action(
              'trash-outline',
              'Chuyển vào thùng rác',
              onDelete,
              theme.danger
            )}
          </View>
        </View>
      </View>

      <View style={{
        height: 3,
        backgroundColor: paper.accent,
      }} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 7,
    overflow: 'hidden',
    marginBottom: 16,
  },

  binding: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingVertical: 9,
  },

  hole: {
    width: 6,
    height: 13,
    borderRadius: 4,
  },

  inner: {
    paddingHorizontal: 14,
    paddingBottom: 12,
  },

  top: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    marginBottom: 9,
  },

  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
    gap: 5,
  },

  small: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 19,
  },

  title: {
    fontFamily: font,
    fontSize: 21,
    lineHeight: 32,
    fontWeight: '700',
    marginBottom: 10,
    letterSpacing: 0,
  },

  contentBox: {
    position: 'relative',
    overflow: 'hidden',
  },

  more: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 10,
    alignSelf: 'flex-start',
  },

  meta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
    marginBottom: 4,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    marginTop: 10,
    paddingTop: 7,
    gap: 6,
  },

  actions: {
    flexDirection: 'row',
    gap: 2,
    marginLeft: 'auto',
  },

  action: {
    width: 42,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
});