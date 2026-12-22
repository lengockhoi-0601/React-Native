import React, { useState, useEffect } from 'react';
import {
  View, Text, Image, Pressable, StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { useApp } from '../context/AppContext';
import SkeletonCard from './SkeletonCard';

export default function DestinationCard({
  item,
  onPress,
  style,
}) {
  const {
    theme,
    isFavorite,
    toggleFavorite,
    isVisited,
  } = useApp();

  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    setLoading(true);
    setFailed(false);
  }, [item.image]);

  const saved = isFavorite(item.id);
  const visited = isVisited(item.id);
  const foreground = theme.dark ? '#14221C' : '#FFFFFF';

  const openDetail = () => onPress?.(item);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.surface,
          borderColor: hovered ? theme.accent : theme.border,
          shadowColor: theme.shadow,
          shadowOpacity: hovered ? 0.18 : 0.07,
          elevation: hovered ? 7 : 2,
        },
        style,
      ]}
    >
      <View style={[
        styles.photo,
        { backgroundColor: theme.category },
      ]}>
        <Pressable
          onPress={openDetail}
          onHoverIn={() => setHovered(true)}
          onHoverOut={() => setHovered(false)}
          style={StyleSheet.absoluteFill}
          accessibilityLabel={`Xem ${item.name}`}
        >
          {!failed ? (
            <Image
              source={{ uri: item.image }}
              resizeMode="cover"
              onLoadEnd={() => setLoading(false)}
              onError={() => {
                setFailed(true);
                setLoading(false);
              }}
              style={[
                styles.image,
                { transform: [{ scale: hovered ? 1.04 : 1 }] },
              ]}
            />
          ) : (
            <View style={styles.placeholder}>
              <Ionicons
                name="image-outline"
                size={36}
                color={theme.muted}
              />
              <Text style={{ color: theme.muted }}>
                {item.name}
              </Text>
            </View>
          )}

          {loading && !failed && (
            <View
              pointerEvents="none"
              style={StyleSheet.absoluteFill}
            >
              <SkeletonCard imageOnly />
            </View>
          )}

          <LinearGradient
            pointerEvents="none"
            colors={['transparent', 'rgba(10,25,18,0.72)']}
            style={styles.gradient}
          />

          <Text style={styles.region}>
            {item.region?.toUpperCase() || 'VIỆT NAM'}
          </Text>
        </Pressable>

        <View style={styles.rating}>
          <Ionicons name="star" size={13} color="#F5B942"/>
          <Text style={styles.ratingText}>
            {item.rating.toFixed(1)}
          </Text>
        </View>

        <Pressable
          onPress={() => toggleFavorite(item.id)}
          accessibilityLabel={
            saved ? 'Bỏ yêu thích' : 'Thêm yêu thích'
          }
          accessibilityState={{ selected: saved }}
          style={({ pressed }) => [
            styles.heart,
            { transform: [{ scale: pressed ? 0.88 : 1 }] },
          ]}
        >
          <Ionicons
            name={saved ? 'heart' : 'heart-outline'}
            size={22}
            color={saved ? '#E05252' : '#183D32'}
          />
        </Pressable>

        {visited && (
          <View style={styles.visited}>
            <Ionicons
              name="checkmark-circle"
              size={13}
              color="#FFFFFF"
            />
            <Text style={styles.ratingText}>Đã đến</Text>
          </View>
        )}
      </View>

      <View style={styles.body}>
        <Pressable onPress={openDetail}>
          <Text
            numberOfLines={1}
            style={[styles.name, { color: theme.text }]}
          >
            {item.name}
          </Text>

          <View style={styles.row}>
            <Ionicons
              name="location-outline"
              size={15}
              color={theme.accent}
            />
            <Text
              numberOfLines={1}
              style={[
                styles.location,
                { color: theme.muted },
              ]}
            >
              {item.location}
            </Text>
          </View>
        </Pressable>

        <Text
          numberOfLines={2}
          style={[styles.tagline, { color: theme.muted }]}
        >
          {item.tagline}
        </Text>

        <View style={styles.meta}>
          <View style={styles.row}>
            <Ionicons
              name="time-outline"
              size={15}
              color={theme.primary}
            />
            <Text style={[styles.small, { color: theme.muted }]}>
              {item.duration}
            </Text>
          </View>

          <View style={styles.row}>
            <Ionicons
              name="trail-sign-outline"
              size={15}
              color={theme.primary}
            />
            <Text style={[styles.small, { color: theme.muted }]}>
              {item.difficulty}
            </Text>
          </View>
        </View>

        {!!item.budget && (
          <View style={[
            styles.budget,
            { borderTopColor: theme.border },
          ]}>
            <Text style={[styles.small, { color: theme.muted }]}>
              Chi phí minh họa
            </Text>

            <Text style={[
              styles.price,
              { color: theme.primary },
            ]}>
              {item.budget}
            </Text>
          </View>
        )}

        <Pressable
          onPress={openDetail}
          style={({ pressed }) => [
            styles.button,
            {
              backgroundColor: hovered
                ? theme.category
                : theme.primary,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
        >
          <Text style={{
            color: hovered ? theme.primary : foreground,
            fontWeight: '800',
            fontSize: 12,
            flex: 1,
          }}>
            Khám phá hành trình
          </Text>

          <Ionicons
            name="arrow-forward"
            size={17}
            color={hovered ? theme.primary : foreground}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 0,
    borderWidth: 1,
    borderRadius: 22,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 7 },
    shadowRadius: 14,
  },
  photo: {
    width: '100%',
    aspectRatio: 1.5,
    position: 'relative',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  region: {
    position: 'absolute',
    left: 12,
    bottom: 12,
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 10,
    letterSpacing: 1.5,
  },
  rating: {
    position: 'absolute',
    top: 11,
    left: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    padding: 7,
    borderRadius: 8,
    backgroundColor: 'rgba(12,30,22,0.8)',
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  heart: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  visited: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: '#286D48',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    padding: 6,
    borderRadius: 7,
  },
  body: {
    flex: 1,
    padding: 15,
    gap: 11,
  },
  name: {
    fontSize: 23,
    fontWeight: '900',
    letterSpacing: -0.6,
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  location: {
    fontSize: 12,
    flex: 1,
  },
  tagline: {
    minHeight: 40,
    fontSize: 13,
    lineHeight: 20,
  },
  meta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  small: {
    fontSize: 11,
  },
  budget: {
    borderTopWidth: 1,
    paddingTop: 11,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 5,
  },
  price: {
    fontSize: 14,
    fontWeight: '900',
  },
  button: {
    marginTop: 'auto',
    borderRadius: 12,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});