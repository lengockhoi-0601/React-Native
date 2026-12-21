import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SHADOW } from '../constants/theme';
import { formatMoney } from '../utils/format';

export default function ServiceCard({
  service,
  onPress,
  featured = false,
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        featured && styles.featuredCard,
        pressed && {
          opacity: 0.86,
          transform: [{ scale: 0.985 }],
        },
      ]}
    >
      <Image
        source={{ uri: service.image }}
        style={[
          styles.image,
          featured && styles.featuredImage,
        ]}
      />

      <View
        style={[
          styles.content,
          featured && styles.featuredContent,
        ]}
      >
        <Text style={styles.category}>
          {featured
            ? 'SIGNATURE SERVICE'
            : service.category.toUpperCase()}
        </Text>

        <Text style={[
          styles.name,
          featured && styles.featuredName,
        ]}>
          {service.name}
        </Text>

        <Text style={styles.subtitle}>
          {service.subtitle}
        </Text>

        <View style={styles.bottom}>
          <Text style={[
            styles.price,
            featured && { fontSize: 23 },
          ]}>
            {formatMoney(service.price)}
          </Text>

          <View style={styles.duration}>
            <Ionicons
              name="time-outline"
              size={14}
              color={COLORS.muted}
            />

            <Text style={styles.timeText}>
              {service.duration} phút
            </Text>
          </View>

          {featured && (
            <View style={styles.featuredArrow}>
              <Ionicons
                name="arrow-up-outline"
                size={19}
                color={COLORS.goldLight}
                style={{ transform: [{ rotate: '45deg' }] }}
              />
            </View>
          )}
        </View>
      </View>

      {!featured && (
        <Ionicons
          name="chevron-forward"
          size={17}
          color={COLORS.goldDark}
        />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    gap: 12,
    marginBottom: 13,
    ...SHADOW,
  },

  featuredCard: {
    flexDirection: 'column',
    alignItems: 'stretch',
    padding: 0,
    overflow: 'hidden',
    gap: 0,
    marginBottom: 17,
  },

  image: {
    width: 96,
    height: 116,
    borderRadius: 7,
    backgroundColor: COLORS.border,
  },

  featuredImage: {
    width: '100%',
    height: 225,
    borderRadius: 0,
  },

  content: {
    flex: 1,
    minWidth: 0,
  },

  featuredContent: {
    padding: 19,
    flexGrow: 0,
  },

  category: {
    color: COLORS.goldDark,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.4,
    marginBottom: 6,
  },

  name: {
    fontFamily: FONTS.serif,
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },

  featuredName: {
    fontSize: 28,
  },

  subtitle: {
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 6,
  },

  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },

  price: {
    fontFamily: FONTS.serif,
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },

  duration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  timeText: {
    fontSize: 11,
    color: COLORS.muted,
  },

  featuredArrow: {
    marginLeft: 'auto',
    width: 39,
    height: 39,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
  },
});