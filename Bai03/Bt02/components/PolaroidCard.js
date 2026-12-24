
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { filmColors } from '../constants/theme';

export default function PolaroidCard({
  item,
  theme,
  onRestore,
  onCopy,
  onDelete,
  busy,
}) {
  const animation = useRef(
    new Animated.Value(0)
  ).current;

  useEffect(() => {
    const effect = Animated.timing(animation, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    });

    effect.start();

    return () => effect.stop();
  }, [animation]);

  const color =
    filmColors[(item.number - 1) % filmColors.length];

  const date = new Date(item.createdAt);

  const pad = (value) =>
    String(value).padStart(2, '0');

  const formattedDate =
    `${pad(date.getDate())}/` +
    `${pad(date.getMonth() + 1)}/` +
    `${date.getFullYear()}`;

  const formattedTime =
    `${pad(date.getHours())}:` +
    `${pad(date.getMinutes())}`;

  const actions = [
    {
      icon: 'copy-outline',
      label: 'Copy',
      accessibilityLabel: 'Sao chép lại văn bản',
      color: theme.blueText,
      onPress: () => onCopy(item.text),
    },
    {
      icon: 'return-up-back-outline',
      label: 'Khôi phục',
      accessibilityLabel: 'Khôi phục văn bản',
      color: theme.text,
      onPress: () => onRestore(item.text),
    },
    {
      icon: 'trash-outline',
      label: 'Xóa',
      accessibilityLabel: 'Xóa thẻ văn bản',
      color: theme.roseText,
      onPress: () => onDelete(item),
    },
  ];

  return (
    <Animated.View
      style={[
        styles.card,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          shadowColor: theme.shadow,
          opacity: animation,
          transform: [
            {
              translateY: animation.interpolate({
                inputRange: [0, 1],
                outputRange: [12, 0],
              }),
            },
          ],
        },
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Khôi phục nội dung"
        disabled={busy}
        onPress={() => onRestore(item.text)}
        style={[
          styles.photo,
          { backgroundColor: color },
        ]}
      >
        <Text style={styles.quote}>“</Text>

        <Text
          numberOfLines={4}
          style={styles.content}
        >
          {item.text}
        </Text>
      </Pressable>

      <View style={styles.info}>
        <Text
          style={[
            styles.number,
            { color: theme.text },
          ]}
        >
          SỐ {String(item.number).padStart(3, '0')}
        </Text>

        <Ionicons
          name="camera-outline"
          size={17}
          color={theme.muted}
        />
      </View>

      <Text
        style={[
          styles.caption,
          { color: theme.muted },
        ]}
      >
        {formattedDate} · {formattedTime}
      </Text>

      <Text
        style={[
          styles.caption,
          { color: theme.muted },
        ]}
      >
        {Array.from(item.text).length} ký tự
      </Text>

      <View
        style={[
          styles.actions,
          { borderTopColor: theme.border },
        ]}
      >
        {actions.map((action) => (
          <Pressable
            key={action.label}
            accessibilityRole="button"
            accessibilityLabel={
              action.accessibilityLabel
            }
            disabled={busy}
            onPress={action.onPress}
            style={({ pressed }) => [
              styles.action,
              {
                opacity:
                  busy || pressed ? 0.5 : 1,
              },
            ]}
          >
            <Ionicons
              name={action.icon}
              size={19}
              color={action.color}
            />

            <Text
              style={[
                styles.actionLabel,
                { color: action.color },
              ]}
            >
              {action.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text
        style={[
          styles.brand,
          { color: theme.muted },
        ]}
      >
        TEXT CAPTURE
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    padding: 9,
    borderRadius: 5,
    borderWidth: 1,
    marginBottom: 15,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 7,
    elevation: 2,
  },
  photo: {
    height: 125,
    padding: 12,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  quote: {
    position: 'absolute',
    top: -8,
    left: 8,
    fontSize: 65,
    color: 'rgba(255,255,255,0.45)',
  },
  content: {
    color: '#343B48',
    fontSize: 13,
    lineHeight: 20,
    fontStyle: 'italic',
    fontWeight: '500',
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 4,
  },
  number: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  caption: {
    fontSize: 10,
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    marginTop: 10,
    paddingTop: 5,
  },
  action: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
  },
  actionLabel: {
    fontSize: 9,
    marginTop: 5,
    textAlign: 'center',
  },
  brand: {
    fontSize: 8,
    letterSpacing: 1.3,
    textAlign: 'center',
    marginTop: 9,
    marginBottom: 3,
  },
});
