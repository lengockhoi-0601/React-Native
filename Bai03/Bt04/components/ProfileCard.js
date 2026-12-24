import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { getInitials } from '../utils/validation';

export default function ProfileCard({ profile, theme, status }) {
  const statusColor = status === 'saved' ? '#8FF4C9' : '#FFE0A3';
  const statusLabel = status === 'saved' ? 'Đã lưu' : status === 'changed' ? 'Chưa lưu thay đổi' : 'Chưa tạo hồ sơ';
  return (
    <LinearGradient colors={theme.cardGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
      {[90, 140, 190, 240, 290].map(size => (
        <View key={size} pointerEvents="none" style={[styles.orbit, { width: size, height: size, borderRadius: size / 2, top: -size / 2, right: -size / 2 }]} />
      ))}
      <View style={styles.top}>
        <View style={styles.topLabel}><Ionicons name="id-card-outline" size={19} color="#FFFFFF" /><Text style={styles.eyebrow}>HỒ SƠ SINH VIÊN</Text></View>
        <Text style={styles.brand}>K.</Text>
      </View>
      <View style={styles.identity}>
        <View style={styles.avatar}>
          {profile.avatar ? <Image source={{ uri: profile.avatar }} accessibilityLabel="Ảnh đại diện" style={styles.image} /> : <Text style={styles.initials}>{getInitials(profile.fullName)}</Text>}
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.name}>{profile.fullName || 'Hồ sơ của bạn'}</Text>
          <Text style={styles.detail}>{profile.className ? 'Lớp ' + profile.className : 'Sinh viên'}</Text>
          <Text style={styles.id}>{profile.studentId || 'Chưa có mã sinh viên'}</Text>
        </View>
      </View>
      <View style={styles.line} />
      <View style={styles.bottom}>
        <Text style={styles.edition}>STUDIO PRO · 2.0</Text>
        <View style={styles.status}><View style={[styles.statusDot, { backgroundColor: statusColor }]} /><Text style={styles.statusText}>{statusLabel}</Text></View>
      </View>
    </LinearGradient>
  );
}
const styles = StyleSheet.create({
  card: { overflow: 'hidden', padding: 22, borderRadius: 23, gap: 20, minHeight: 218 },
  orbit: { position: 'absolute', borderColor: 'rgba(255,255,255,0.14)', borderWidth: 1 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  topLabel: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  eyebrow: { color: '#F1EFFF', fontSize: 10, letterSpacing: 1.4, fontWeight: '700' },
  brand: { color: '#FFF', fontSize: 25, fontWeight: '900' },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: { width: 78, height: 78, borderRadius: 25, backgroundColor: '#FFFFFF25', borderColor: '#FFFFFF50', borderWidth: 1, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  image: { width: '100%', height: '100%' },
  initials: { color: '#FFF', fontSize: 28, fontWeight: '900' },
  name: { color: '#FFF', fontSize: 22, fontWeight: '800', letterSpacing: -0.5 },
  detail: { color: '#F1EFFF', fontSize: 13, marginTop: 4 },
  id: { color: '#F1EFFF', fontSize: 12, fontWeight: '600', marginTop: 5 },
  line: { height: 1, backgroundColor: '#FFFFFF35' },
  bottom: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  edition: { color: '#F1EFFF', fontSize: 10, fontWeight: '700', letterSpacing: 1.1 },
  status: { backgroundColor: '#FFFFFF20', borderRadius: 20, paddingVertical: 7, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 6 },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  statusText: { color: '#FFF', fontSize: 11, fontWeight: '600' },
});