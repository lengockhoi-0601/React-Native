import React from 'react';

import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function ResetModal({
  visible,
  onCancel,
  onConfirm,
  theme,
  scale,
  t,
  busy,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => {
        if (!busy) onCancel();
      }}
    >
      <View
        style={[
          styles.overlay,
          { backgroundColor: theme.overlay },
        ]}
      >
        <View
          style={[
            styles.modal,
            { backgroundColor: theme.card },
          ]}
        >
          <View
            style={[
              styles.iconBox,
              { backgroundColor: theme.dangerBg },
            ]}
          >
            <Ionicons
              name="refresh-outline"
              size={34}
              color={theme.danger}
            />
          </View>

          <Text
            style={[
              styles.title,
              {
                color: theme.text,
                fontSize: 21 * scale,
              },
            ]}
          >
            {t.resetTitle}
          </Text>

          <Text
            style={[
              styles.description,
              {
                color: theme.secondary,
                fontSize: 14 * scale,
                lineHeight: 22 * scale,
              },
            ]}
          >
            {t.resetDescription}
          </Text>

          <Pressable
            disabled={busy}
            onPress={onConfirm}
            style={({ pressed }) => [
              styles.button,
              {
                backgroundColor: '#DC3545',
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            {busy ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.confirmText}>
                {t.confirm}
              </Text>
            )}
          </Pressable>

          <Pressable
            disabled={busy}
            onPress={onCancel}
            style={({ pressed }) => [
              styles.button,
              {
                marginTop: 10,
                backgroundColor: theme.input,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Text
              style={{
                fontSize: 16 * scale,
                color: theme.text,
                fontWeight: '600',
              }}
            >
              {t.cancel}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    padding: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  modal: {
    width: '100%',
    maxWidth: 370,
    padding: 25,
    borderRadius: 28,
    alignItems: 'center',
  },

  iconBox: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 18,
  },

  description: {
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 24,
  },

  button: {
    width: '100%',
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    padding: 12,
  },

  confirmText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});