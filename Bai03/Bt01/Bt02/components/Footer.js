
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { filmStripe } from '../constants/theme';

export default function Footer({ theme }) {
  return (
    <View
      style={[
        styles.container,
        { borderTopColor: theme.border },
      ]}
    >
      <View
        style={[
          styles.icon,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
          },
        ]}
      >
        <Ionicons
          name="camera-outline"
          size={28}
          color={theme.text}
        />
      </View>

      <Text
        style={[
          styles.signature,
          { color: theme.text },
        ]}
      >
        Lê Ngọc Khôi.
      </Text>

      <Text
        style={[
          styles.credit,
          { color: theme.muted },
        ]}
      >
        DESIGNED & DEVELOPED BY KHOI
      </Text>

      <Text
        style={[
          styles.student,
          { color: theme.text },
        ]}
      >
        MSSV: CDCNTT18B16
      </Text>

      <Text
        style={[
          styles.course,
          { color: theme.muted },
        ]}
      >
        Lập trình React Native
      </Text>

      <Text
        style={[
          styles.course,
          { color: theme.muted },
        ]}
      >
        Bài 3 · Sử dụng các API · Bài tập 2
      </Text>

      <View style={styles.stripe}>
        {filmStripe.map((color) => (
          <View
            key={color}
            style={{
              width: 18,
              height: 5,
              backgroundColor: color,
            }}
          />
        ))}
      </View>

      <View style={styles.technologies}>
        {[
          'React Native',
          'Expo',
          'Clipboard API',
          'AsyncStorage',
        ].map((item) => (
          <View
            key={item}
            style={[
              styles.tag,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
              },
            ]}
          >
            <Text
              style={[
                styles.tagText,
                { color: theme.muted },
              ]}
            >
              {item}
            </Text>
          </View>
        ))}
      </View>

      <Text
        style={[
          styles.version,
          { color: theme.text },
        ]}
      >
        KHOI CLIPBOARDAPP · V1.2.0
      </Text>

      <Text
        style={[
          styles.version,
          { color: theme.muted },
        ]}
      >
        TEXT CAPTURE · FINAL EDITION
      </Text>

      <Text
        style={[
          styles.copyright,
          { color: theme.muted },
        ]}
      >
        © 2026 Lê Ngọc Khôi
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    borderTopWidth: 1,
    paddingTop: 28,
    paddingBottom: 18,
  },
  icon: {
    width: 53,
    height: 53,
    borderRadius: 27,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signature: {
    fontFamily: Platform.select({
      ios: 'Georgia',
      android: 'serif',
      web: 'Georgia, serif',
      default: 'serif',
    }),
    fontSize: 29,
    fontStyle: 'italic',
    marginTop: 13,
  },
  credit: {
    fontSize: 9,
    letterSpacing: 1.6,
    fontWeight: '600',
    marginTop: 9,
  },
  student: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 15,
  },
  course: {
    fontSize: 11,
    marginTop: 5,
    textAlign: 'center',
  },
  stripe: {
    flexDirection: 'row',
    marginVertical: 18,
    borderRadius: 3,
    overflow: 'hidden',
  },
  technologies: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 15,
  },
  tag: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 9,
    paddingVertical: 5,
    margin: 3,
  },
  tagText: {
    fontSize: 9,
    fontWeight: '500',
  },
  version: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.2,
    marginTop: 6,
  },
  copyright: {
    fontSize: 10,
    marginTop: 10,
  },
});
