import React from 'react';
import { View, Text, Modal, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import styles from '../styles/styles';

export default function ConfirmDialog({ dialog, onClose }) {
  if (!dialog) return null;
  const choose = (button) => {
    onClose();
    button?.onPress?.();
  };
  return (
    <Modal visible transparent animationType="fade"
      onRequestClose={() => choose(dialog.buttons.find(b => b.style === 'cancel') || dialog.buttons[0])}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard} accessibilityViewIsModal>
          <View style={[styles.modalIcon, { backgroundColor: dialog.color }]}>
            <Feather name={dialog.icon} size={37} color={COLORS.dark} />
          </View>
          <Text style={styles.modalTitle}>{dialog.title}</Text>
          <Text style={styles.modalMessage}>{dialog.message}</Text>
          <View style={styles.modalActions}>
            {dialog.buttons.map(button => (
              <Pressable key={button.text} accessibilityRole="button"
                onPress={() => choose(button)}
                style={({ pressed }) => [
                  styles.modalButton,
                  { backgroundColor: button.style === 'cancel' ? COLORS.white : dialog.color },
                  pressed && styles.pressed,
                ]}>
                <Text style={styles.buttonText}>{button.text}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}