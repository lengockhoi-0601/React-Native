import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BRAND, PALETTES } from '../constants/theme';

export default function Header({ theme, preferences, onThemeChange, compact }) {
  return (
    <View style={[styles.header, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={styles.brand}>
        <View style={[styles.logo, { backgroundColor: theme.button }]}>
          <Text style={styles.logoText}>K.</Text>
        </View>
        <View style={{ flexShrink: 1 }}>
          <Text style={[styles.title, { color: theme.text }]}>{BRAND.name}</Text>
          <Text style={[styles.subtitle, { color: theme.muted }]}>{BRAND.edition}</Text>
        </View>
      </View>
      <View style={[styles.controls, compact && styles.compact]}>
        <View style={styles.swatches}>
          {Object.entries(PALETTES).map(([key, p]) => {
            const selected = preferences.palette === key;
            return (
              <Pressable key={key} accessibilityRole="button" accessibilityLabel={'Màu ' + p.label}
                accessibilityState={{ selected }} onPress={() => onThemeChange({ palette: key })}
                style={[styles.swatch, { borderColor: selected ? theme.primary : 'transparent' }]}>
                <View style={[styles.dot, { backgroundColor: p.swatch }]}>
                  {selected && <Ionicons name="checkmark" size={13} color="#fff" />}
                </View>
              </Pressable>
            );
          })}
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel={theme.dark ? 'Bật chế độ sáng' : 'Bật chế độ tối'}
          onPress={() => onThemeChange({ mode: theme.dark ? 'light' : 'dark' })}
          style={[styles.mode, { backgroundColor: theme.input, borderColor: theme.border }]}>
          <Ionicons name={theme.dark ? 'sunny-outline' : 'moon-outline'} size={21} color={theme.primary} />
          {!compact && <Text style={{ color: theme.text, fontSize: 12, fontWeight: '600' }}>{theme.dark ? 'Sáng' : 'Tối'}</Text>}
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, borderWidth: 1, borderRadius: 20, padding: 15 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 11, flexShrink: 1 },
  logo: { width: 45, height: 45, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  logoText: { color: '#FFF', fontWeight: '900', fontSize: 25 },
  title: { fontWeight: '900', fontSize: 18, letterSpacing: -0.5 },
  subtitle: { fontSize: 11, marginTop: 3, fontWeight: '600' },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  compact: { flexGrow: 1, justifyContent: 'space-between' },
  swatches: { flexDirection: 'row', gap: 3 },
  swatch: { width: 35, height: 35, borderWidth: 2, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  dot: { height: 23, width: 23, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  mode: { paddingHorizontal: 12, height: 42, borderRadius: 12, borderWidth: 1, flexDirection: 'row', gap: 7, alignItems: 'center', justifyContent: 'center' },
});