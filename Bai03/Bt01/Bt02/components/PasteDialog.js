import React, { useState, useEffect } from 'react';

import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function PasteDialog({
  visible,
  theme,
  onCancel,
  onConfirm,
}) {
  const [draft, setDraft] = useState('');

  useEffect(() => {
    if (visible) setDraft('');
  }, [visible]);

  const valid = draft.trim().length > 0;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={
          Platform.OS === 'ios' ? 'padding' : undefined
        }
      >
        <View
          style={[
            styles.card,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
            },
          ]}
        >
          <View
            style={[
              styles.icon,
              { backgroundColor: theme.blue },
            ]}
          >
            <Ionicons
              name="clipboard-outline"
              size={28}
              color={theme.blueText}
            />
          </View>

          <Text
            style={[
              styles.eyebrow,
              { color: theme.muted },
            ]}
          >
            CLIPBOARD · TEXT CAPTURE
          </Text>

          <Text
            style={[
              styles.title,
              { color: theme.text },
            ]}
          >
            Dán văn bản
          </Text>

          <Text
            style={[
              styles.description,
              { color: theme.muted },
            ]}
          >
            Trình duyệt đang hạn chế quyền đọc
            Clipboard. Hãy dán nội dung vào khung
            bên dưới để tiếp tục.
          </Text>

          <View style={styles.shortcut}>
            <View
              style={[
                styles.key,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={{ color: theme.text }}>
                Ctrl
              </Text>
            </View>

            <Text style={{ color: theme.muted }}>
              +
            </Text>

            <View
              style={[
                styles.key,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={{ color: theme.text }}>
                V
              </Text>
            </View>
          </View>

          <TextInput
            multiline
            value={draft}
            onChangeText={setDraft}
            placeholder="Dán nội dung của bạn tại đây..."
            placeholderTextColor={theme.muted}
            accessibilityLabel="Nội dung dán thủ công"
            style={[
              styles.input,
              {
                backgroundColor: theme.card,
                color: theme.text,
                borderColor: theme.border,
              },
            ]}
          />

          <Text
            style={[
              styles.hint,
              { color: theme.muted },
            ]}
          >
            {Array.from(draft).length} ký tự · DÁN THỦ CÔNG
          </Text>

          <View style={styles.row}>
            <Pressable
              accessibilityRole="button"
              onPress={onCancel}
              style={[
                styles.button,
                {
                  backgroundColor: theme.card,
                  marginRight: 10,
                },
              ]}
            >
              <Text
                style={[
                  styles.label,
                  { color: theme.text },
                ]}
              >
                Hủy bỏ
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              disabled={!valid}
              onPress={() => onConfirm(draft)}
              style={[
                styles.button,
                {
                  backgroundColor: theme.primary,
                  opacity: valid ? 1 : 0.45,
                },
              ]}
            >
              <Text
                style={[
                  styles.label,
                  {
                    color: theme.onPrimary || '#FFFFFF',
                  },
                ]}
              >
                Dán văn bản
              </Text>
            </Pressable>
          </View>

          <Text
            style={[
              styles.footer,
              { color: theme.muted },
            ]}
          >
            CAPTURE WORDS. KEEP IDEAS.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    maxWidth: 440,
    borderRadius: 20,
    borderWidth: 1,
    padding: 24,
  },

  icon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },

  eyebrow: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 16,
  },

  title: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 8,
  },

  description: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginVertical: 12,
  },

  shortcut: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 18,
  },

  key: {
    borderWidth: 1,
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },

  input: {
    minHeight: 120,
    maxHeight: 200,
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    textAlignVertical: 'top',
  },

  hint: {
    fontSize: 11,
    marginTop: 8,
    marginBottom: 18,
  },

  row: {
    flexDirection: 'row',
  },

  button: {
    flex: 1,
    minHeight: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  label: {
    fontSize: 14,
    fontWeight: '700',
  },

  footer: {
    fontSize: 9,
    letterSpacing: 1.5,
    textAlign: 'center',
    marginTop: 20,
  },
});