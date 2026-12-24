
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Header({ theme, dark, onToggleTheme }) {
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.logo,
          { backgroundColor: theme.primary },
        ]}
      >
        <Ionicons
          name="clipboard-outline"
          size={27}
          color={theme.onPrimary}
        />
      </View>

      <View style={styles.brand}>
        <Text style={[styles.title, { color: theme.text }]}>
          Khoi ClipboardApp.
        </Text>

        <Text style={[styles.subtitle, { color: theme.muted }]}>
          TEXT CAPTURE EDITION
        </Text>
      </View>

      <Pressable
        accessibilityLabel="Chuyển đổi giao diện"
        onPress={onToggleTheme}
        style={({ pressed }) => [
          styles.themeButton,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
            opacity: pressed ? 0.65 : 1,
          },
        ]}
      >
        <Ionicons
          name={dark ? 'sunny-outline' : 'moon-outline'}
          size={22}
          color={theme.text}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },
  logo: {
    width: 49,
    height: 49,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    flex: 1,
    marginLeft: 11,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.9,
  },
  subtitle: {
    fontSize: 9,
    letterSpacing: 1.8,
    marginTop: 4,
    fontWeight: '600',
  },
  themeButton: {
    width: 41,
    height: 41,
    borderRadius: 21,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
