import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FIELDS, HOBBIES } from '../constants/profile';
import { splitHobbies } from '../utils/validation';
import InputField from './InputField';
import AvatarPicker from './AvatarPicker';
import ActionButton from './ActionButton';

export default function ProfileForm({ profile, saved, theme, errors, busy, processingAvatar, onChange, onSave,
  onCancel, onDelete, onChooseAvatar, onRemoveAvatar, onToggleHobby }) {
  const selected = splitHobbies(profile.hobbies).map(x => x.toLocaleLowerCase('vi'));
  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={styles.heading}>
        <View style={[styles.iconBox, { backgroundColor: theme.tint }]}><Ionicons name="create-outline" size={23} color={theme.primary} /></View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: theme.text }]}>{saved ? 'Chỉnh sửa hồ sơ' : 'Tạo hồ sơ cá nhân'}</Text>
          <Text style={[styles.subtitle, { color: theme.muted }]}>Dấu * là thông tin bắt buộc.</Text>
        </View>
      </View>
      <AvatarPicker profile={profile} theme={theme} onChoose={onChooseAvatar} onRemove={onRemoveAvatar} processing={processingAvatar} disabled={busy} />
      {FIELDS.map(({ key, ...field }) => (
        <InputField key={key} {...field} value={profile[key]} theme={theme} disabled={busy}
          error={errors[key]} onChangeText={text => onChange(key, text)} />
      ))}
      <View style={styles.quick}>
        <Text style={[styles.label, { color: theme.muted }]}>Chọn nhanh sở thích</Text>
        <View style={styles.chips}>
          {HOBBIES.map(({ name, icon }) => {
            const active = selected.includes(name.toLocaleLowerCase('vi'));
            return (
              <Pressable key={name} accessibilityRole="button" accessibilityLabel={name} accessibilityState={{ selected: active, disabled: busy }}
                disabled={busy} onPress={() => onToggleHobby(name)}
                style={[styles.chip, { backgroundColor: active ? theme.tint : theme.input, borderColor: active ? theme.primary : theme.border }]}>
                <Ionicons name={active ? 'checkmark-circle' : icon} size={16} color={active ? theme.primary : theme.muted} />
                <Text style={{ color: active ? theme.primary : theme.text, fontSize: 12, fontWeight: active ? '700' : '500' }}>{name}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
      <View style={[styles.line, { backgroundColor: theme.border }]} />
      <View style={styles.actions}>
        <ActionButton title={saved ? 'Cập nhật hồ sơ' : 'Lưu hồ sơ'} icon="checkmark-circle-outline" theme={theme} onPress={onSave} loading={busy} disabled={processingAvatar} style={{ flex: 2, minWidth: 160 }} />
        <ActionButton title={saved ? 'Hủy chỉnh sửa' : 'Đặt lại'} icon="close-outline" theme={theme} onPress={onCancel} variant="secondary" disabled={busy} style={{ flex: 1, minWidth: 115 }} />
      </View>
      {!!saved && <ActionButton title="Xóa hồ sơ" icon="trash-outline" theme={theme} onPress={onDelete} variant="danger" disabled={busy} />}
      <View style={[styles.note, { backgroundColor: theme.input }]}><Ionicons name="phone-portrait-outline" size={17} color={theme.primary} /><Text style={[styles.noteText, { color: theme.muted }]}>Hồ sơ được lưu cục bộ bằng AsyncStorage, không đồng bộ lên máy chủ.</Text></View>
    </View>
  );
}
const styles = StyleSheet.create({
  card: { padding: 19, borderRadius: 23, borderWidth: 1, gap: 17 },
  heading: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  iconBox: { width: 45, height: 45, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 21, fontWeight: '900', letterSpacing: -0.5 },
  subtitle: { fontSize: 12, marginTop: 4 },
  quick: { gap: 9 },
  label: { fontWeight: '700', fontSize: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  chip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 20, borderWidth: 1, gap: 5 },
  line: { height: 1 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  note: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 11, borderRadius: 11 },
  noteText: { flex: 1, fontSize: 11, lineHeight: 17 },
});