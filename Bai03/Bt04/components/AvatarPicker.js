import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import ActionButton from './ActionButton';
import { getInitials } from '../utils/validation';

export default function AvatarPicker({ profile, theme, onChoose, onRemove, processing, disabled }) {
  return (
    <View style={[styles.box, { backgroundColor: theme.input, borderColor: theme.border }]}>
      <View style={[styles.avatar, { backgroundColor: theme.tint, borderColor: theme.border }]}>
        {profile.avatar ? <Image source={{ uri: profile.avatar }} style={styles.image} accessibilityLabel="Ảnh đại diện" /> : <Text style={{ color: theme.primary, fontWeight: '900', fontSize: 24 }}>{getInitials(profile.fullName)}</Text>}
      </View>
      <View style={styles.content}>
        <Text style={{ color: theme.text, fontSize: 14, fontWeight: '800' }}>Ảnh đại diện</Text>
        <Text style={{ color: theme.muted, fontSize: 11, lineHeight: 17 }}>Không bắt buộc. Ảnh sẽ được lưu khi bạn lưu hồ sơ.</Text>
        <View style={styles.actions}>
          <ActionButton title="Chọn ảnh" icon="image-outline" theme={theme} onPress={onChoose} variant="secondary" loading={processing} disabled={disabled} style={{ borderWidth: 1, borderColor: theme.border }} />
          {!!profile.avatar && <ActionButton title="Bỏ ảnh" icon="close-circle-outline" theme={theme} onPress={onRemove} variant="danger" disabled={disabled || processing} />}
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', borderWidth: 1, borderRadius: 16, padding: 13, gap: 12 },
  avatar: { width: 66, height: 66, borderRadius: 22, borderWidth: 1, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  image: { width: '100%', height: '100%' },
  content: { flex: 1, minWidth: 130, gap: 5 },
  actions: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginTop: 3 },
});