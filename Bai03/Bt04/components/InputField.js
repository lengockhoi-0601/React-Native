import React, { useState } from 'react';
import { TextInput, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function InputField({ label, icon, value, onChangeText, placeholder, error, theme, maxLength,
  multiline = false, keyboardType = 'default', autoCapitalize = 'sentences', disabled }) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.root}>
      <View style={styles.labelRow}>
        <Text style={[styles.label, { color: theme.text }]}>{label}<Text style={{ color: theme.danger }}> *</Text></Text>
        <Text style={[styles.count, { color: theme.muted }]}>{value.length}/{maxLength}</Text>
      </View>
      <View style={[styles.box, { backgroundColor: theme.input, borderColor: error ? theme.danger : focused ? theme.primary : theme.border, alignItems: multiline ? 'flex-start' : 'center' }]}>
        <Ionicons name={icon} size={19} color={error ? theme.danger : theme.primary} style={multiline && { marginTop: 3 }} />
        <TextInput accessibilityLabel={label} value={value} onChangeText={onChangeText}
          placeholder={placeholder} placeholderTextColor={theme.muted} editable={!disabled}
          autoCapitalize={autoCapitalize} autoCorrect={false} keyboardType={keyboardType} multiline={multiline}
          maxLength={maxLength} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          style={[styles.input, { color: theme.text }, multiline && styles.multiline]} />
      </View>
      {!!error && <View style={styles.error}><Ionicons name="alert-circle-outline" size={15} color={theme.danger} /><Text accessibilityLiveRegion="polite" style={[styles.errorText, { color: theme.danger }]}>{error}</Text></View>}
    </View>
  );
}
const styles = StyleSheet.create({
  root: { gap: 7 },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  label: { fontSize: 13, fontWeight: '700' },
  count: { fontSize: 10 },
  box: { flexDirection: 'row', gap: 10, paddingVertical: 12, paddingHorizontal: 13, borderRadius: 12, borderWidth: 1.5, minHeight: 49 },
  input: { flex: 1, minWidth: 0, padding: 0, fontSize: 14, lineHeight: 21 },
  multiline: { minHeight: 66, textAlignVertical: 'top' },
  error: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  errorText: { fontSize: 12, flex: 1 },
});