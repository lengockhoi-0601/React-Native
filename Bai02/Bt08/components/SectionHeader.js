import React from 'react';
import {
  View, Text, Pressable, StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  onAction,
}) {
  const { theme } = useApp();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {!!eyebrow && (
          <Text style={[
            styles.eyebrow,
            { color: theme.accent },
          ]}>
            {eyebrow}
          </Text>
        )}

        <Text style={[
          styles.title,
          { color: theme.text },
        ]}>
          {title}
        </Text>

        {!!subtitle && (
          <Text style={[
            styles.subtitle,
            { color: theme.muted },
          ]}>
            {subtitle}
          </Text>
        )}
      </View>

      {!!actionLabel && !!onAction && (
        <Pressable
          onPress={onAction}
          style={[
            styles.action,
            { backgroundColor: theme.category },
          ]}
        >
          <Text style={{
            color: theme.primary,
            fontSize: 12,
            fontWeight: '800',
          }}>
            {actionLabel}
          </Text>

          <Ionicons
            name="arrow-forward"
            color={theme.primary}
            size={15}
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 26,
    marginBottom: 16,
  },
  content: {
    flex: 1,
    minWidth: 0,
    gap: 6,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 21,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    padding: 12,
    borderRadius: 12,
  },
});