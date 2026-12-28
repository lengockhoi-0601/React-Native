import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getGreeting } from '../constants/theme';

const serif = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  web: 'Georgia',
});

export default function Header({
  colors,
  darkMode,
  onToggleTheme,
  onProfile,
}) {
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.top,
          { borderBottomColor: colors.text },
        ]}
      >
        <View style={styles.brand}>
          <Text style={[
            styles.logo,
            { color: colors.text },
          ]}>
            khoi.
          </Text>

          <Text style={[
            styles.brandLabel,
            { color: colors.secondary },
          ]}>
            THE NOTEBOOK
          </Text>
        </View>

        <TouchableOpacity
          onPress={onToggleTheme}
          style={styles.iconButton}
        >
          <Ionicons
            name={darkMode ? 'sunny-outline' : 'moon-outline'}
            size={23}
            color={colors.text}
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onProfile}
          style={[
            styles.avatar,
            { backgroundColor: colors.primary },
          ]}
        >
          <Text style={{
            color: colors.onPrimary,
            fontWeight: '800',
          }}>
            LK
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.hero}>
        <Text style={[
          styles.edition,
          { color: colors.secondary },
        ]}>
          PERSONAL JOURNAL — VOL. 01
        </Text>

        <Text style={[
          styles.headline,
          { color: colors.text },
        ]}>
          Write it.
        </Text>

        <Text style={[
          styles.headline,
          styles.italic,
          { color: colors.text },
        ]}>
          Remember it.
        </Text>

        <View style={[
          styles.accent,
          { backgroundColor: colors.accent },
        ]}/>

        <Text style={[
          styles.greeting,
          { color: colors.text },
        ]}>
          {getGreeting()}
        </Text>

        <Text style={[
          styles.description,
          { color: colors.secondary },
        ]}>
          Một không gian nhỏ dành cho những ý tưởng lớn.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 15,
    borderBottomWidth: 1,
    gap: 12,
  },
  brand: {
    flex: 1,
  },
  logo: {
    fontFamily: serif,
    fontSize: 36,
    fontWeight: 'bold',
    letterSpacing: -2,
  },
  brandLabel: {
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 2.5,
  },
  iconButton: {
    padding: 8,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    paddingTop: 26,
  },
  edition: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 16,
  },
  headline: {
    fontFamily: serif,
    fontSize: 42,
    fontWeight: 'bold',
    letterSpacing: -1.5,
    lineHeight: 48,
  },
  italic: {
    fontStyle: 'italic',
    fontWeight: 'normal',
  },
  accent: {
    width: 60,
    height: 5,
    marginVertical: 18,
  },
  greeting: {
    fontSize: 15,
    fontWeight: '700',
  },
  description: {
    fontSize: 13,
    lineHeight: 21,
    marginTop: 5,
  },
});