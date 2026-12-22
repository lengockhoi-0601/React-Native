import React, { useState } from 'react';
import {
  View, Text, ScrollView, Pressable, TextInput,
  StyleSheet, useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DrawerActions } from '@react-navigation/native';
import TravelHeader from './TravelHeader';
import { useApp } from '../context/AppContext';
import { APP_CONFIG } from '../constants/theme';

// Measure the actual content area, not the whole window.
export function useContentWidth() {
  const { width } = useWindowDimensions();
  const [measured, setMeasured] = useState(0);
  return {
    width: measured || Math.max(280, width - (width >= 1024 ? 260 : 0)),
    onLayout: (event) => {
      const next = Math.round(event.nativeEvent.layout.width);
      if (next > 0) setMeasured(next);
    },
  };
}

export function Header({ navigation, fromDrawer = false, ...props }) {
  const { width } = useWindowDimensions();
  return (
    <TravelHeader
      onMenuPress={width < 1024 ? () => navigation.dispatch(DrawerActions.openDrawer()) : undefined}
      onProfilePress={() => fromDrawer
        ? navigation.navigate('MainTabs', { screen: 'Profile' })
        : navigation.navigate('Profile')}
      onFavoritesPress={() => fromDrawer
        ? navigation.navigate('MainTabs', { screen: 'Favorites' })
        : navigation.navigate('Favorites')}
      showGreeting={false}
      {...props}
    />
  );
}

export function Page({ children, maxWidth = 1400, keyboard = false }) {
  const { theme } = useApp();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={[styles.page, { maxWidth }]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps={keyboard ? 'handled' : 'never'}
    >
      {children}
    </ScrollView>
  );
}

export function Heading({ title, subtitle }) {
  const { theme } = useApp();
  return (
    <View style={{ gap: 7, marginBottom: 5 }}>
      <Text style={[styles.heading, { color: theme.text }]}>{title}</Text>
      {!!subtitle && <Text style={[styles.subtitle, { color: theme.muted }]}>{subtitle}</Text>}
    </View>
  );
}

export function Panel({ children, style }) {
  const { theme } = useApp();
  return (
    <View style={[styles.panel, {
      backgroundColor: theme.surface, borderColor: theme.border,
    }, style]}>{children}</View>
  );
}

export function Action({ title, icon, onPress, variant = 'primary', disabled = false, style }) {
  const { theme } = useApp();
  const solid = variant === 'primary' || variant === 'accent';
  const backgroundColor = variant === 'accent' ? '#B85420'
    : variant === 'primary' ? theme.primary
    : theme.category;
  const color = variant === 'accent' ? '#FFFFFF'
    : solid ? (theme.dark ? '#14221C' : '#FFFFFF')
    : variant === 'danger' ? theme.danger : theme.primary;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.action, { backgroundColor, opacity: disabled ? 0.45 : pressed ? 0.75 : 1 }, style,
      ]}
    >
      {!!icon && <Ionicons name={icon} size={18} color={color}/>}
      <Text style={[styles.actionText, { color }]}>{title}</Text>
    </Pressable>
  );
}

export function Field({ label, style, multiline = false, ...props }) {
  const { theme } = useApp();
  return (
    <View style={{ gap: 6, minWidth: 0 }}>
      {!!label && <Text style={[styles.fieldLabel, { color: theme.text }]}>{label}</Text>}
      <TextInput
        placeholderTextColor={theme.muted}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={[styles.input, {
          color: theme.text, backgroundColor: theme.background, borderColor: theme.border,
        }, multiline && { minHeight: 90 }, style]}
        {...props}
      />
    </View>
  );
}

export function Options({ label, options, value, onChange }) {
  const { theme } = useApp();
  return (
    <View style={{ gap: 8 }}>
      {!!label && <Text style={[styles.fieldLabel, { color: theme.text }]}>{label}</Text>}
      <View style={styles.wrap}>
        {options.map((option) => {
          const item = typeof option === 'string' ? { id: option, name: option } : option;
          const selected = value === item.id;
          return (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onChange(item.id)}
              style={[styles.chip, {
                backgroundColor: selected ? theme.primary : theme.category,
                borderColor: selected ? theme.primary : theme.border,
              }]}
            >
              <Text style={{
                fontSize: 12, fontWeight: '700',
                color: selected ? (theme.dark ? '#14221C' : '#FFFFFF') : theme.text,
              }}>{item.name}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export function Empty({ icon = 'compass-outline', title, text, actionLabel, onAction }) {
  const { theme } = useApp();
  return (
    <Panel style={{ alignItems: 'center', paddingVertical: 32 }}>
      <View style={[styles.emptyIcon, { backgroundColor: theme.category }]}>
        <Ionicons name={icon} size={36} color={theme.primary}/>
      </View>
      <Text style={{ color: theme.text, fontSize: 21, fontWeight: '900', textAlign: 'center' }}>{title}</Text>
      {!!text && <Text style={[styles.subtitle, { color: theme.muted, textAlign: 'center', maxWidth: 460 }]}>{text}</Text>}
      {!!actionLabel && <Action title={actionLabel} icon="arrow-forward" onPress={onAction}/>}
    </Panel>
  );
}

export function Footer() {
  const { theme } = useApp();
  return (
    <View style={[styles.footer, { borderTopColor: theme.border }]}>
      <Ionicons name="compass-outline" size={25} color={theme.accent}/>
      <Text style={{ color: theme.primary, fontSize: 16, fontWeight: '900' }}>KHOI. ADVENTURE</Text>
      <Text style={{ color: theme.muted, fontSize: 11, lineHeight: 19, textAlign: 'center' }}>
        TravellingApp 2.0 · Lê Ngọc Khôi{'\n'}CDCNTT18B16 · © 2026 Lê Ngọc Khôi
      </Text>
    </View>
  );
}

// An optional calendar date in YYYY-MM-DD; invalid calendar dates are rejected.
export function validTripDate(value) {
  if (!value) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00.000Z');
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function TripForm({ initial = {}, onSubmit, onCancel, submitLabel = 'Lưu kế hoạch' }) {
  const { theme } = useApp();
  const [title, setTitle] = useState(initial.title || '');
  const [date, setDate] = useState(initial.date || '');
  const [days, setDays] = useState(String(initial.days || 3));
  const [note, setNote] = useState(initial.note || '');
  const [error, setError] = useState('');

  const submit = () => {
    const n = Number(days);
    if (!title.trim()) return setError('Vui lòng nhập tên chuyến đi.');
    if (!validTripDate(date.trim())) return setError('Ngày phải hợp lệ theo định dạng YYYY-MM-DD.');
    if (!/^\d+$/.test(days.trim()) || !Number.isInteger(n) || n < 1 || n > APP_CONFIG.maxTripDays) {
      return setError('Số ngày phải từ 1 đến ' + APP_CONFIG.maxTripDays + '.');
    }
    setError('');
    onSubmit({ title: title.trim(), date: date.trim(), days: n, note: note.trim() });
  };

  return (
    <View style={{ gap: 13 }}>
      <Field label="Tên chuyến đi" value={title} onChangeText={setTitle} maxLength={70}/>
      <Field label="Ngày khởi hành (không bắt buộc)" value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" maxLength={10}/>
      <Field label="Số ngày" value={days} onChangeText={setDays} keyboardType="number-pad" maxLength={2}/>
      <Field label="Ghi chú" value={note} onChangeText={setNote} multiline maxLength={500} placeholder="Đi cùng ai, cần chuẩn bị gì..."/>
      {!!error && <Text accessibilityLiveRegion="polite" style={{ color: theme.danger, fontSize: 12 }}>{error}</Text>}
      <View style={styles.wrap}>
        <Action title={submitLabel} icon="checkmark-outline" onPress={submit}/>
        <Action title="Hủy" variant="secondary" onPress={onCancel}/>
      </View>
    </View>
  );
}

export const styles = StyleSheet.create({
  page: { width: '100%', alignSelf: 'center', paddingHorizontal: 20, paddingBottom: 32, gap: 18 },
  panel: { borderWidth: 1, borderRadius: 22, padding: 20, gap: 14, minWidth: 0 },
  heading: { fontSize: 32, fontWeight: '900', letterSpacing: -1 },
  subtitle: { fontSize: 14, lineHeight: 23 },
  fieldLabel: { fontSize: 12, fontWeight: '800' },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, minHeight: 46, fontSize: 14 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 9 },
  chip: { borderWidth: 1, borderRadius: 11, paddingHorizontal: 12, paddingVertical: 10 },
  action: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14, paddingVertical: 12, borderRadius: 12, gap: 8, minHeight: 44 },
  actionText: { fontSize: 12, fontWeight: '800' },
  emptyIcon: { width: 74, height: 74, borderRadius: 37, alignItems: 'center', justifyContent: 'center' },
  footer: { alignItems: 'center', borderTopWidth: 1, paddingVertical: 24, marginTop: 10, gap: 9 },
});