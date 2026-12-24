import React from 'react';
import { Modal, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from './ActionButton';

export default function ConfirmModal({ kind, theme, loading, onCancel, onConfirm }) {
  const deleting = kind === 'delete';
  return (
    <Modal visible={!!kind} transparent animationType="fade" onRequestClose={loading ? () => {} : onCancel}>
      <View style={styles.overlay}>
        <View accessibilityViewIsModal style={[styles.dialog, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={[styles.icon, { backgroundColor: deleting ? theme.dangerBg : theme.tint }]}>
            <Ionicons name={deleting ? 'trash-outline' : 'arrow-undo-outline'} size={30} color={deleting ? theme.danger : theme.primary} />
          </View>
          <Text style={[styles.title, { color: theme.text }]}>{deleting ? 'Xóa hồ sơ cá nhân?' : 'Hủy thay đổi?'}</Text>
          <Text style={[styles.description, { color: theme.muted }]}>{deleting
            ? 'Thông tin và ảnh đại diện đã lưu sẽ bị xóa khỏi thiết bị. Thao tác này không thể hoàn tác.'
            : 'Thông tin vừa chỉnh sửa chưa được lưu sẽ bị bỏ. Hồ sơ đã lưu (nếu có) vẫn được giữ nguyên.'}</Text>
          <View style={styles.actions}>
            <ActionButton title="Hủy bỏ" theme={theme} variant="secondary" onPress={onCancel} disabled={loading} style={{ flex: 1 }} />
            <ActionButton title={deleting ? 'Xác nhận xóa' : 'Bỏ thay đổi'} theme={theme} variant={deleting ? 'solidDanger' : 'primary'} onPress={onConfirm} loading={loading} style={{ flex: 1.25 }} />
          </View>
        </View>
      </View>
    </Modal>
  );
}
const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(12,14,29,0.65)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  dialog: { width: '100%', maxWidth: 420, borderRadius: 24, borderWidth: 1, alignItems: 'center', padding: 24, gap: 15 },
  icon: { width: 65, height: 65, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 21, fontWeight: '900', textAlign: 'center' },
  description: { fontSize: 13, lineHeight: 21, textAlign: 'center' },
  actions: { flexDirection: 'row', gap: 8, width: '100%', marginTop: 5 },
});