import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import styles from '../styles/styles';

export default function ActionButton({ title, description, icon, color, onPress }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [
        styles.actionButton, { backgroundColor: color },
        pressed && styles.pressed,
      ]}>
      <View style={styles.actionIcon}>
        <Feather name={icon} size={24} color={COLORS.dark} />
      </View>
      <View style={styles.flex}>
        <Text style={styles.actionTitle}>{title}</Text>
        <Text style={styles.secondary}>{description}</Text>
      </View>
      <Feather name="arrow-up-right" size={22} color={COLORS.dark} />
    </Pressable>
  );
}