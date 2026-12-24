
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TextStats from './TextStats';

export default function TextEditor({
  text,
  onChangeText,
  theme,
  inputRef,
}) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={[styles.heading, { color: theme.text }]}>
          01 / Soạn thảo văn bản
        </Text>

        <Text style={[styles.label, { color: theme.muted }]}>
          GÓC CÁ NHÂN
        </Text>
      </View>

      <View
        style={[
          styles.polaroid,
          {
            backgroundColor: theme.surface,
            borderColor: focused
              ? theme.muted
              : theme.border,
            shadowColor: theme.shadow,
          },
        ]}
      >
        <View
          style={[
            styles.editor,
            { backgroundColor: theme.card },
          ]}
        >
          <View style={styles.editorHeader}>
            <Text style={[styles.label, { color: theme.muted }]}>
              GHI LẠI Ý TƯỞNG...
            </Text>

            <Ionicons
              name="create-outline"
              size={19}
              color={theme.muted}
            />
          </View>

          <TextInput
            ref={inputRef}
            accessibilityLabel="Nhập văn bản"
            multiline
            value={text}
            onChangeText={onChangeText}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Nhập câu chữ, ghi chú hoặc ý tưởng của bạn tại đây..."
            placeholderTextColor={theme.muted}
            selectionColor="#8DA9D1"
            style={[
              styles.input,
              { color: theme.text },
            ]}
          />

          <View style={styles.editorFooter}>
            <View
              style={[
                styles.dot,
                {
                  backgroundColor: focused
                    ? '#8DA9D1'
                    : '#A8B99D',
                },
              ]}
            />

            <Text style={[styles.label, { color: theme.muted }]}>
              {focused
                ? 'ĐANG SOẠN THẢO'
                : 'SẴN SÀNG NHẬP LIỆU'}
            </Text>
          </View>
        </View>

        <TextStats text={text} theme={theme} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 17,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  heading: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.4,
    flexShrink: 1,
    marginRight: 8,
  },
  label: {
    fontSize: 9,
    letterSpacing: 1,
    fontWeight: '600',
  },
  polaroid: {
    padding: 11,
    borderWidth: 1,
    borderRadius: 7,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2,
  },
  editor: {
    padding: 15,
    borderRadius: 4,
    marginBottom: 10,
  },
  editorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  input: {
    fontSize: 16,
    lineHeight: 25,
    minHeight: 145,
    paddingVertical: 14,
    paddingHorizontal: 0,
    textAlignVertical: 'top',
  },
  editorFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 7,
  },
});
