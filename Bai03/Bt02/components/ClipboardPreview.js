
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ClipboardPreview({
  pastedText,
  theme,
}) {
  const hasContent = pastedText.length > 0;

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={[styles.heading, { color: theme.text }]}>
          02 / Nội dung đã dán
        </Text>

        <Ionicons
          name="clipboard-outline"
          size={20}
          color={theme.muted}
        />
      </View>

      <View
        style={[
          styles.polaroid,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
            shadowColor: theme.shadow,
          },
        ]}
      >
        <View
          style={[
            styles.preview,
            {
              backgroundColor: hasContent
                ? theme.green
                : theme.card,
            },
          ]}
        >
          {hasContent ? (
            <>
              <Text
                style={[
                  styles.quote,
                  { color: theme.greenText },
                ]}
              >
                “
              </Text>

              <Text
                selectable
                style={[
                  styles.content,
                  { color: theme.greenText },
                ]}
              >
                {pastedText}
              </Text>
            </>
          ) : (
            <View style={styles.empty}>
              <Ionicons
                name="images-outline"
                size={36}
                color={theme.muted}
              />

              <Text
                style={[
                  styles.emptyTitle,
                  { color: theme.text },
                ]}
              >
                Chưa có nội dung được dán
              </Text>

              <Text
                style={[
                  styles.emptyDescription,
                  { color: theme.muted },
                ]}
              >
                Nhấn Dán văn bản để lấy nội dung từ bộ nhớ tạm.
              </Text>
            </View>
          )}
        </View>

        <View style={styles.footer}>
          <Text style={[styles.caption, { color: theme.muted }]}>
            {hasContent
              ? 'Đã dán văn bản thành công.'
              : 'Đang chờ nội dung từ Clipboard.'}
          </Text>

          <Ionicons
            name={
              hasContent
                ? 'checkmark-circle-outline'
                : 'time-outline'
            }
            size={19}
            color={
              hasContent
                ? theme.greenText
                : theme.muted
            }
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 28,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  heading: {
    fontSize: 16,
    fontWeight: '700',
  },
  polaroid: {
    padding: 11,
    borderWidth: 1,
    borderRadius: 6,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 9,
    elevation: 2,
  },
  preview: {
    padding: 18,
    minHeight: 125,
    borderRadius: 3,
  },
  quote: {
    fontSize: 54,
    lineHeight: 49,
    fontFamily: Platform.OS === 'ios'
      ? 'Georgia'
      : 'serif',
  },
  content: {
    fontSize: 16,
    lineHeight: 25,
    fontStyle: 'italic',
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  emptyTitle: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 10,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 17,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 3,
    paddingTop: 13,
    paddingBottom: 5,
  },
  caption: {
    fontSize: 12,
    fontStyle: 'italic',
    flexShrink: 1,
    marginRight: 8,
  },
});
