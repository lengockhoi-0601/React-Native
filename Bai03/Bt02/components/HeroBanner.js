
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { filmStripe } from '../constants/theme';

const serif = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  web: 'Georgia, serif',
  default: 'serif',
});

export default function HeroBanner({ theme }) {
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.hero,
          borderColor: theme.border,
        },
      ]}
    >
      <View style={styles.top}>
        <Text style={[styles.eyebrow, { color: theme.muted }]}>
          NGHỆ THUẬT LƯU GIỮ CÂU CHỮ
        </Text>

        <Ionicons
          name="sparkles-outline"
          size={19}
          color={theme.muted}
        />
      </View>

      <Text style={[styles.heading, { color: theme.text }]}>
        Capture words.{'\n'}Keep ideas.
      </Text>

      <Text style={[styles.description, { color: theme.muted }]}>
        Ghi lại câu chữ. Lưu giữ ý tưởng.
      </Text>

      <View style={styles.artwork}>
        <View style={styles.caption}>
          <Text style={[styles.edition, { color: theme.text }]}>
            VOL. 01
          </Text>

          <Text style={[styles.small, { color: theme.muted }]}>
            BỘ SƯU TẬP{'\n'}CÁ NHÂN
          </Text>

          <Text style={[styles.small, { color: theme.muted }]}>
            EST. 2026
          </Text>
        </View>

        <View style={[styles.polaroid, styles.backPhoto]}>
          <View
            style={[
              styles.photo,
              { backgroundColor: '#8DA9D1' },
            ]}
          >
            <Ionicons
              name="document-text-outline"
              size={38}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.photoLabel}>
            Ý TƯỞNG / 002
          </Text>
        </View>

        <View style={[styles.polaroid, styles.frontPhoto]}>
          <View
            style={[
              styles.photo,
              { backgroundColor: '#E7B5A6' },
            ]}
          >
            <Text style={styles.quote}>“</Text>
          </View>

          <Text style={styles.photoLabel}>
            CÂU CHỮ / 001
          </Text>
        </View>
      </View>

      <View style={styles.stripe}>
        {filmStripe.map((color) => (
          <View
            key={color}
            style={{
              flex: 1,
              backgroundColor: color,
            }}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 22,
    marginBottom: 26,
    overflow: 'hidden',
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.2,
    flexShrink: 1,
    marginRight: 8,
  },
  heading: {
    fontFamily: serif,
    fontSize: 35,
    lineHeight: 41,
    fontStyle: 'italic',
    marginTop: 16,
    letterSpacing: -1,
  },
  description: {
    fontSize: 12,
    marginTop: 10,
  },
  artwork: {
    height: 150,
    marginTop: 14,
    position: 'relative',
  },
  caption: {
    position: 'absolute',
    bottom: 15,
    left: 0,
  },
  edition: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  small: {
    fontSize: 8,
    lineHeight: 14,
    letterSpacing: 1.2,
    marginTop: 7,
  },
  polaroid: {
    position: 'absolute',
    width: 101,
    height: 122,
    backgroundColor: '#FFFEFA',
    padding: 7,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 7,
    elevation: 4,
  },
  backPhoto: {
    right: 4,
    top: 8,
    transform: [{ rotate: '12deg' }],
  },
  frontPhoto: {
    right: 65,
    top: 17,
    transform: [{ rotate: '-10deg' }],
  },
  photo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quote: {
    fontFamily: serif,
    color: '#FFFFFF',
    fontSize: 90,
    lineHeight: 100,
  },
  photoLabel: {
    color: '#343B48',
    fontSize: 8,
    letterSpacing: 0.8,
    textAlign: 'center',
    marginTop: 9,
    marginBottom: 3,
  },
  stripe: {
    flexDirection: 'row',
    height: 5,
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 8,
  },
});
