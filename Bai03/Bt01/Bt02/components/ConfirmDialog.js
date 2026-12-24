
import React from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ConfirmDialog({
  visible,
  title,
  message,
  onCancel,
  onConfirm,
  theme,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View
          style={[
            styles.dialog,
            { backgroundColor: theme.surface },
          ]}
        >
          <View
            style={[
              styles.icon,
              { backgroundColor: theme.rose },
            ]}
          >
            <Ionicons
              name="trash-outline"
              size={29}
              color={theme.roseText}
            />
          </View>

          <Text style={[styles.title, { color: theme.text }]}>
            {title}
          </Text>

          <Text style={[styles.message, { color: theme.muted }]}>
            {message}
          </Text>

          <View style={styles.actions}>
            <Pressable
              onPress={onCancel}
              style={[
                styles.button,
                {
                  backgroundColor: theme.card,
                  marginRight: 10,
                },
              ]}
            >
              <Text style={[styles.buttonText, { color: theme.text }]}>
                Hủy bỏ
              </Text>
            </Pressable>

            <Pressable
              onPress={onConfirm}
              style={[
                styles.button,
                { backgroundColor: theme.primary },
              ]}
            >
              <Text
                style={[
                  styles.buttonText,
                  { color: theme.onPrimary },
                ]}
              >
                Xác nhận
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },
  dialog: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 22,
    padding: 25,
    alignItems: 'center',
  },
  icon: {
    width: 65,
    height: 65,
    borderRadius: 33,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 21,
    fontWeight: '800',
    marginTop: 17,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    lineHeight: 22,
    marginTop: 10,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 24,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 11,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
