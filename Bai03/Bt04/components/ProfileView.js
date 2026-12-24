import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FIELDS } from '../constants/profile';
import ActionButton from './ActionButton';

export default function ProfileView({ profile, theme, onEdit, onDelete, onCopy, busy }) {
  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={styles.heading}>
        <View style={[styles.iconBox, { backgroundColor: theme.tint }]}><Ionicons name="person-circle-outline" size={24} color={theme.primary} /></View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: theme.text }]}>Hồ sơ cá nhân</Text>
          <Text style={[styles.subtitle, { color: theme.success }]}>Đã lưu trên thiết bị</Text>
        </View>
      </View>
      <View>
        {FIELDS.map(({ key, icon, label }, i) => (
          <View key={key} style={[styles.field, i > 0 && { borderTopWidth: 1, borderTopColor: theme.border }]}>
            <View style={[styles.fieldIcon, { backgroundColor: theme.input }]}><Ionicons name={icon} size={20} color={theme.primary} /></View>
            <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
              <Text style={[styles.label, { color: theme.muted }]}>{label}</Text>
              <Text selectable style={[styles.value, { color: theme.text }]}>{profile[key] || 'Chưa nhập'}</Text>
            </View>
            {(key === 'studentId' || key === 'email') && !!profile[key] && (
              <Pressable accessibilityRole="button" accessibilityLabel={'Sao chép ' + label} onPress={() => onCopy(profile[key], label)}
                style={[styles.copy, { backgroundColor: theme.tint }]}>
                <Ionicons name="copy-outline" size={18} color={theme.primary} />
              </Pressable>
            )}
          </View>
        ))}
      </View>
      <View style={styles.actions}>
        <ActionButton title="Chỉnh sửa hồ sơ" icon="create-outline" theme={theme} onPress={onEdit} disabled={busy} style={{ flex: 2, minWidth: 155 }} />
        <ActionButton title="Xóa hồ sơ" icon="trash-outline" theme={theme} onPress={onDelete} variant="danger" disabled={busy} style={{ flex: 1, minWidth: 110 }} />
      </View>
      <Text style={[styles.note, { color: theme.muted }]}>Ảnh đại diện và thông tin đã lưu sẽ tự động xuất hiện khi mở lại ứng dụng.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  card: { padding: 19, borderRadius: 23, borderWidth: 1, gap: 16 },
  heading: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  iconBox: { width: 45, height: 45, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  title: { fontWeight: '900', fontSize: 21, letterSpacing: -0.5 },
  subtitle: { fontSize: 12, marginTop: 4, fontWeight: '600' },
  field: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, gap: 11 },
  fieldIcon: { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 11, fontWeight: '600' },
  value: { fontSize: 15, fontWeight: '700', lineHeight: 21 },
  copy: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  note: { fontSize: 11, lineHeight: 17 },
});