import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProgressRing from './ProgressRing';
import { getCompletion, splitHobbies, formatDate } from '../utils/validation';

export default function ProfileStats({ profile, saved, theme, status }) {
  const { percentage, completed, total } = getCompletion(profile);
  const tags = splitHobbies(profile.hobbies);
  const panel = { backgroundColor: theme.surface, borderColor: theme.border };
  const storageColor = status === 'saved' ? theme.success : theme.primary;
  return (
    <View style={styles.group}>
      <View style={styles.row}>
        <View style={[styles.stat, panel]}>
          <Text style={[styles.label, { color: theme.text }]}>Hoàn thiện</Text>
          <ProgressRing percentage={percentage} theme={theme} />
          <Text style={[styles.caption, { color: theme.muted }]}>{completed}/{total} mục hợp lệ</Text>
        </View>
        <View style={[styles.stat, panel]}>
          <Text style={[styles.label, { color: theme.text }]}>Lưu trữ</Text>
          <View style={[styles.storageIcon, { backgroundColor: theme.tint }]}><Ionicons name="server-outline" color={storageColor} size={27} /></View>
          <Text style={[styles.storage, { color: storageColor }]}>{saved ? 'Đã lưu' : 'Chưa lưu'}</Text>
          <Text style={[styles.caption, { color: theme.muted }]}>{status === 'changed' ? 'Có thay đổi mới' : 'Trên thiết bị'}</Text>
        </View>
      </View>
      <View style={[styles.panel, panel]}>
        <View style={styles.heading}><Ionicons name="heart-outline" size={19} color={theme.primary} /><Text style={[styles.label, { color: theme.text }]}>Sở thích cá nhân</Text></View>
        {tags.length ? <View style={styles.tags}>{tags.map(tag => <View key={tag} style={[styles.tag, { backgroundColor: theme.tint }]}><Text style={{ color: theme.primary, fontSize: 12, fontWeight: '600' }}>{tag}</Text></View>)}</View> : <Text style={{ color: theme.muted, fontSize: 13 }}>Chưa có sở thích. Hãy thêm sở thích trong hồ sơ.</Text>}
      </View>
      <View style={[styles.panel, panel]}>
        <View style={styles.heading}><Ionicons name="time-outline" size={19} color={theme.primary} /><Text style={[styles.label, { color: theme.text }]}>Lịch sử hồ sơ</Text></View>
        <View style={styles.dateRow}><Text style={[styles.caption, { color: theme.muted }]}>Ngày tạo</Text><Text style={[styles.date, { color: theme.text }]}>{formatDate(saved?.createdAt)}</Text></View>
        <View style={[styles.separator, { backgroundColor: theme.border }]} />
        <View style={styles.dateRow}><Text style={[styles.caption, { color: theme.muted }]}>Cập nhật lần cuối</Text><Text style={[styles.date, { color: theme.text }]}>{formatDate(saved?.updatedAt)}</Text></View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  group: { gap: 12 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  stat: { flex: 1, minWidth: 134, padding: 14, borderWidth: 1, borderRadius: 18, alignItems: 'center', justifyContent: 'space-between', gap: 6 },
  label: { fontSize: 13, fontWeight: '800' },
  caption: { fontSize: 11, lineHeight: 16, textAlign: 'center' },
  storageIcon: { width: 50, height: 50, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginTop: 9 },
  storage: { fontSize: 18, fontWeight: '800', textAlign: 'center' },
  panel: { borderRadius: 18, borderWidth: 1, padding: 17, gap: 12 },
  heading: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tag: { borderRadius: 18, paddingHorizontal: 12, paddingVertical: 7, maxWidth: '100%' },
  dateRow: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', alignItems: 'center', gap: 7 },
  separator: { height: 1 },
  date: { fontSize: 11, fontWeight: '700' },
});