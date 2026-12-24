
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

import { products } from '../data/products';

export default function Header({
  width,
  theme,
  dark,
  onToggleTheme,
  favoriteCount,
  onlyFavorites,
  onToggleFavorites,
  onExplore,
}) {
  const wide = width >= 900;
  const [imageError, setImageError] = useState(false);

  return (
    <View
      style={[
        styles.container,
        { borderColor: theme.border },
      ]}
    >
      <View
        style={[
          styles.nav,
          { backgroundColor: theme.surface },
        ]}
      >
        <View style={{ flex: 1 }}>
          <Text style={[styles.logo, { color: theme.text }]}>
            KHOI®
          </Text>

          <Text style={[styles.small, { color: theme.muted }]}>
            SNEAKERS / EST. 2026
          </Text>
        </View>

        <Pressable
          accessibilityLabel="Hiển thị sản phẩm yêu thích"
          onPress={onToggleFavorites}
          style={[
            styles.navButton,
            {
              borderColor: theme.border,
              backgroundColor: onlyFavorites
                ? theme.accent
                : theme.secondary,
            },
          ]}
        >
          <Text
            style={{
              color: onlyFavorites ? '#171717' : theme.text,
              fontWeight: '900',
            }}
          >
            ♥ {favoriteCount}
          </Text>
        </Pressable>

        <Pressable
          accessibilityLabel="Chuyển đổi giao diện sáng tối"
          onPress={onToggleTheme}
          style={[
            styles.navButton,
            {
              borderColor: theme.border,
              backgroundColor: theme.secondary,
            },
          ]}
        >
          <Text style={{ color: theme.text, fontSize: 20 }}>
            {dark ? '☀' : '☾'}
          </Text>
        </Pressable>
      </View>

      <View
        style={[
          styles.hero,
          { flexDirection: wide ? 'row' : 'column' },
        ]}
      >
        <Text style={styles.backgroundNumber}>01</Text>

        <View style={styles.heroContent}>
          <Text style={styles.edition}>
            ● SIGNATURE EDITION / VOL. 03
          </Text>

          <Text
            style={[
              styles.title,
              {
                fontSize: wide
                  ? 76
                  : width >= 600
                  ? 60
                  : width < 360
                  ? 32
                  : 42,
              },
            ]}
          >
            STEP INTO{'\n'}THE FUTURE.
          </Text>

          <Text style={styles.description}>
            Old-school soul.{'\n'}
            Future-ready style.
          </Text>

          <Pressable
            onPress={onExplore}
            style={({ pressed }) => [
              styles.explore,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Text style={styles.exploreText}>
              EXPLORE COLLECTION ↗
            </Text>
          </Pressable>

          <Text style={styles.heroCaption}>
            DESIGNED IN VIETNAM / 2026
          </Text>
        </View>

        <View
          style={[
            styles.heroVisual,
            {
              width: wide ? '43%' : '100%',
              height: wide ? 320 : 220,
            },
          ]}
        >
          <View style={styles.circle} />

          {!imageError ? (
            <Image
              source={{ uri: products[0].image }}
              onError={() => setImageError(true)}
              resizeMode="contain"
              style={styles.heroImage}
            />
          ) : (
            <Text style={styles.fallback}>👟</Text>
          )}

          <View style={styles.visualTag}>
            <Text style={styles.visualTagText}>
              DROP / 001
            </Text>
          </View>

          <Text style={styles.visualIndex}>01—06</Text>
        </View>
      </View>

      <View style={styles.strip}>
        <Text style={styles.stripText}>
          ★ STREET CULTURE / RETRO FUTURE / ORIGINAL ★
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    marginBottom: 22,
  },
  nav: {
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logo: {
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: -2,
  },
  small: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  navButton: {
    minWidth: 42,
    height: 42,
    paddingHorizontal: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    backgroundColor: '#FF531F',
    padding: 22,
    overflow: 'hidden',
    position: 'relative',
    alignItems: 'center',
  },
  backgroundNumber: {
    position: 'absolute',
    right: -20,
    top: -65,
    fontSize: 300,
    fontWeight: '900',
    color: 'rgba(0,0,0,0.06)',
  },
  heroContent: {
    flexGrow: 1,
    flexShrink: 1,
    alignSelf: 'stretch',
    justifyContent: 'center',
  },
  edition: {
    color: '#171717',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 22,
  },
  title: {
    color: '#171717',
    fontWeight: '900',
    letterSpacing: -2.5,
  },
  description: {
    color: '#171717',
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '600',
    marginTop: 16,
  },
  explore: {
    alignSelf: 'flex-start',
    backgroundColor: '#171717',
    padding: 16,
    marginTop: 22,
  },
  exploreText: {
    color: '#D9F54A',
    fontSize: 11,
    fontWeight: '900',
  },
  heroCaption: {
    color: '#171717',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 16,
  },
  heroVisual: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginTop: 12,
  },
  circle: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#171717',
    backgroundColor: '#D9F54A',
  },
  heroImage: {
    width: '88%',
    height: '80%',
  },
  fallback: {
    fontSize: 110,
  },
  visualTag: {
    position: 'absolute',
    top: 12,
    right: 8,
    backgroundColor: '#171717',
    padding: 10,
  },
  visualTagText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
  },
  visualIndex: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    fontSize: 26,
    fontWeight: '900',
  },
  strip: {
    backgroundColor: '#171717',
    padding: 12,
    alignItems: 'center',
  },
  stripText: {
    color: '#D9F54A',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
    textAlign: 'center',
  },
});
