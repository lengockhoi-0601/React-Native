
import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  Animated,
  StyleSheet,
} from 'react-native';

import { formatPrice } from '../data/products';

export default function ProductCard({
  product,
  theme,
  favorite,
  onFavorite,
  onOpen,
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const [imageError, setImageError] = useState(false);

  const discount = Math.round(
    (1 - product.price / product.oldPrice) * 100
  );

  const animate = (value) => {
    Animated.spring(scale, {
      toValue: value,
      friction: 6,
      tension: 120,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={[
        styles.card,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          transform: [{ scale }],
        },
      ]}
    >
      <View style={styles.top}>
        <View>
          <Text style={[styles.number, { color: theme.text }]}>
            NO. {product.id}
          </Text>

          <Text style={[styles.sku, { color: theme.muted }]}>
            {product.sku}
          </Text>
        </View>

        <Pressable
          onPress={() => onFavorite(product.id)}
          accessibilityLabel={
            favorite ? 'Bỏ yêu thích' : 'Thêm yêu thích'
          }
          accessibilityState={{ selected: favorite }}
          style={[
            styles.favorite,
            {
              borderColor: theme.border,
              backgroundColor: favorite
                ? theme.accent
                : theme.secondary,
            },
          ]}
        >
          <Text
            style={{
              fontSize: 24,
              color: favorite ? '#171717' : theme.text,
            }}
          >
            {favorite ? '♥' : '♡'}
          </Text>
        </Pressable>
      </View>

      <Pressable
        onPress={() => onOpen(product)}
        onPressIn={() => animate(0.97)}
        onPressOut={() => animate(1)}
        style={[
          styles.imageBox,
          { backgroundColor: product.color },
        ]}
      >
        <Text style={styles.backgroundNumber}>
          {product.id}
        </Text>

        {!imageError ? (
          <Image
            source={{ uri: product.image }}
            onError={() => setImageError(true)}
            resizeMode="contain"
            style={styles.image}
          />
        ) : (
          <View style={styles.fallback}>
            <Text style={{ fontSize: 70 }}>👟</Text>
            <Text style={styles.fallbackText}>
              IMAGE UNAVAILABLE
            </Text>
          </View>
        )}

        <View style={styles.discount}>
          <Text style={styles.discountText}>
            -{discount}%
          </Text>
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {product.badge}
          </Text>
        </View>
      </Pressable>

      <View style={styles.content}>
        <Text style={[styles.brand, { color: theme.muted }]}>
          {product.brand} / {product.category}
        </Text>

        <Text style={[styles.name, { color: theme.text }]}>
          {product.name}
        </Text>

        <Text style={[styles.oldPrice, { color: theme.muted }]}>
          {formatPrice(product.oldPrice)}
        </Text>

        <Text style={[styles.price, { color: theme.text }]}>
          {formatPrice(product.price)}
        </Text>

        <Pressable
          onPress={() => onOpen(product)}
          onPressIn={() => animate(0.97)}
          onPressOut={() => animate(1)}
          style={({ pressed }) => [
            styles.detailButton,
            {
              backgroundColor: theme.accent,
              opacity: pressed ? 0.75 : 1,
            },
          ]}
        >
          <Text style={styles.detailText}>
            VIEW DETAILS
          </Text>

          <Text style={styles.arrow}>↗</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderWidth: 2,
  },
  top: {
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  number: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1,
  },
  sku: {
    fontSize: 9,
    fontWeight: '700',
    marginTop: 4,
  },
  favorite: {
    width: 38,
    height: 38,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageBox: {
    height: 220,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backgroundNumber: {
    position: 'absolute',
    fontSize: 160,
    fontWeight: '900',
    color: 'rgba(0,0,0,0.06)',
  },
  image: {
    width: '90%',
    height: '80%',
  },
  fallback: {
    alignItems: 'center',
  },
  fallbackText: {
    fontSize: 9,
    fontWeight: '800',
    marginTop: 8,
    color: '#171717',
  },
  discount: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#171717',
    padding: 8,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
  },
  badge: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    backgroundColor: '#D9F54A',
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  badgeText: {
    color: '#171717',
    fontSize: 9,
    fontWeight: '900',
  },
  content: {
    padding: 16,
    flex: 1,
  },
  brand: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  name: {
    fontSize: 22,
    fontWeight: '900',
    marginTop: 8,
    minHeight: 54,
  },
  oldPrice: {
    fontSize: 12,
    textDecorationLine: 'line-through',
    marginTop: 8,
  },
  price: {
    fontSize: 23,
    fontWeight: '900',
    marginTop: 4,
    marginBottom: 18,
  },
  detailButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    marginTop: 'auto',
  },
  detailText: {
    color: '#171717',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  arrow: {
    color: '#171717',
    fontSize: 24,
    fontWeight: '900',
  },
});
