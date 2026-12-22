import React, { useState, useEffect } from 'react';
import {
  View, Text, Image, Pressable, StyleSheet,
  useWindowDimensions,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

export default function FavoriteCard({
  item,
  onPress,
  style,
}) {
  const {
    theme,
    removeFavorite,
    isVisited,
    toggleVisited,
  } = useApp();

  const { width } = useWindowDimensions();
  const compact = width < 480;

  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [item.image]);

  const visited = isVisited(item.id);

  return (
    <View style={[
      styles.card,
      {
        backgroundColor: theme.surface,
        borderColor: theme.border,
      },
      style,
    ]}>
      <Pressable
        onPress={() => onPress?.(item)}
        style={[
          styles.imageBox,
          {
            width: compact ? 95 : 140,
            backgroundColor: theme.category,
          },
        ]}
      >
        {!failed ? (
          <Image
            source={{ uri: item.image }}
            resizeMode="cover"
            style={styles.image}
            onError={() => setFailed(true)}
          />
        ) : (
          <Ionicons
            name="image-outline"
            size={30}
            color={theme.muted}
          />
        )}

        <View style={styles.saved}>
          <Ionicons name="bookmark" size={11} color="#FFFFFF"/>
          <Text style={styles.savedText}>Đã lưu</Text>
        </View>
      </Pressable>

      <View style={styles.body}>
        <View style={styles.top}>
          <Pressable
            style={{ flex: 1, minWidth: 0 }}
            onPress={() => onPress?.(item)}
          >
            <Text
              numberOfLines={1}
              style={[styles.name, { color: theme.text }]}
            >
              {item.name}
            </Text>

            <Text
              numberOfLines={1}
              style={[
                styles.location,
                { color: theme.muted },
              ]}
            >
              {item.location}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => removeFavorite(item.id)}
            accessibilityLabel="Bỏ yêu thích"
            style={[
              styles.heart,
              { backgroundColor: theme.category },
            ]}
          >
            <Ionicons
              name="heart"
              size={20}
              color={theme.danger}
            />
          </Pressable>
        </View>

        <View style={styles.meta}>
          <Ionicons name="star" size={14} color="#D9A441"/>
          <Text style={{ color: theme.text, fontSize: 12 }}>
            {item.rating}
          </Text>

          <Ionicons
            name="time-outline"
            size={15}
            color={theme.muted}
          />
          <Text style={{ color: theme.muted, fontSize: 12 }}>
            {item.duration}
          </Text>
        </View>

        {!compact && (
          <Text
            numberOfLines={2}
            style={{
              color: theme.muted,
              fontSize: 12,
              lineHeight: 18,
            }}
          >
            {item.tagline}
          </Text>
        )}

        <View style={styles.actions}>
          <Pressable
            onPress={() => toggleVisited(item.id)}
            style={[
              styles.visitButton,
              {
                backgroundColor: theme.category,
                borderColor: visited
                  ? theme.success
                  : theme.border,
              },
            ]}
          >
            <Ionicons
              name={visited
                ? 'checkmark-circle'
                : 'footsteps-outline'}
              size={15}
              color={visited ? theme.success : theme.primary}
            />
            <Text style={{
              color: visited ? theme.success : theme.primary,
              fontSize: 11,
              fontWeight: '700',
            }}>
              {visited ? 'Đã đến' : 'Đánh dấu đã đến'}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => onPress?.(item)}
            style={styles.details}
          >
            <Text style={{
              color: theme.primary,
              fontSize: 12,
              fontWeight: '800',
            }}>
              Chi tiết
            </Text>
            <Ionicons
              name="arrow-forward"
              color={theme.primary}
              size={15}
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 10,
    borderWidth: 1,
    borderRadius: 21,
    gap: 12,
    marginBottom: 14,
  },
  imageBox: {
    minHeight: 150,
    borderRadius: 14,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  saved: {
    position: 'absolute',
    bottom: 7,
    left: 7,
    backgroundColor: 'rgba(24,61,50,0.88)',
    padding: 6,
    borderRadius: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  savedText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
  body: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 4,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    fontSize: 20,
    fontWeight: '900',
  },
  location: {
    marginTop: 4,
    fontSize: 12,
  },
  heart: {
    width: 35,
    height: 35,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  visitButton: {
    borderWidth: 1,
    borderRadius: 9,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    gap: 5,
  },
  details: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
});