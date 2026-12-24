
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ActionButtons({
  theme,
  onCopy,
  onPaste,
  onClear,
  busy,
}) {
  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Sao chép văn bản"
        disabled={busy}
        onPress={onCopy}
        style={({ pressed }) => [
          styles.copyButton,
          {
            backgroundColor: theme.primary,
            opacity: busy ? 0.6 : 1,
            transform: [{ scale: pressed ? 0.97 : 1 }],
          },
        ]}
      >
        <View
          style={[
            styles.cameraIcon,
            { borderColor: theme.onPrimary },
          ]}
        >
          <Ionicons
            name="camera-outline"
            size={26}
            color={theme.onPrimary}
          />
        </View>

        <View style={styles.copyContent}>
          <Text
            style={[
              styles.copyTitle,
              { color: theme.onPrimary },
            ]}
          >
            Sao chép văn bản
          </Text>

          <Text
            style={[
              styles.copySubtitle,
              { color: theme.onPrimary },
            ]}
          >
            COPY TO CLIPBOARD
          </Text>
        </View>

        <Ionicons
          name="arrow-up-outline"
          size={21}
          color={theme.onPrimary}
          style={{ transform: [{ rotate: '45deg' }] }}
        />
      </Pressable>

      <View style={styles.row}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dán văn bản"
          disabled={busy}
          onPress={onPaste}
          style={({ pressed }) => [
            styles.secondary,
            {
              backgroundColor: theme.blue,
              marginRight: 10,
              opacity: busy ? 0.6 : 1,
              transform: [{ scale: pressed ? 0.96 : 1 }],
            },
          ]}
        >
          <Ionicons
            name="clipboard-outline"
            size={25}
            color={theme.blueText}
          />

          <Text
            style={[
              styles.buttonTitle,
              { color: theme.blueText },
            ]}
          >
            Dán văn bản
          </Text>

          <Text
            style={[
              styles.buttonCaption,
              { color: theme.blueText },
            ]}
          >
            PASTE
          </Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Xóa văn bản"
          disabled={busy}
          onPress={onClear}
          style={({ pressed }) => [
            styles.secondary,
            {
              backgroundColor: theme.rose,
              opacity: busy ? 0.6 : 1,
              transform: [{ scale: pressed ? 0.96 : 1 }],
            },
          ]}
        >
          <Ionicons
            name="trash-outline"
            size={25}
            color={theme.roseText}
          />

          <Text
            style={[
              styles.buttonTitle,
              { color: theme.roseText },
            ]}
          >
            Xóa văn bản
          </Text>

          <Text
            style={[
              styles.buttonCaption,
              { color: theme.roseText },
            ]}
          >
            CLEAR
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 28,
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 15,
    minHeight: 78,
  },
  cameraIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copyContent: {
    flex: 1,
    marginLeft: 12,
  },
  copyTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  copySubtitle: {
    fontSize: 9,
    letterSpacing: 1.4,
    opacity: 0.7,
    marginTop: 5,
  },
  row: {
    flexDirection: 'row',
    marginTop: 10,
  },
  secondary: {
    flex: 1,
    paddingVertical: 17,
    paddingHorizontal: 8,
    borderRadius: 13,
    alignItems: 'center',
  },
  buttonTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 8,
  },
  buttonCaption: {
    fontSize: 9,
    letterSpacing: 1.5,
    marginTop: 5,
  },
});
