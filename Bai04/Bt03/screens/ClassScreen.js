
import React, { useState, useRef } from 'react';
import {
  View, Text, ScrollView, Alert, RefreshControl,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { saveClass, deleteClass } from '../database/database';

import {
  Heading, Button, Field, Empty, Sheet, Section, page,
} from '../components/UI';

import ClassCard from '../components/ClassCard';

export default function ClassScreen({
  theme: t, classes, refresh, notify, refreshing, onRefresh,
}) {
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState('');
  const [id, setId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const lock = useRef(false);

  const open = item => {
    setName(item?.name ?? '');
    setId(item?.id ?? null);
    setError('');
    setVisible(true);
  };

  const handleSave = async () => {
    if (lock.current) return;

    lock.current = true;
    setSaving(true);
    setError('');

    try {
      await saveClass(name, id);
      setVisible(false);
      notify('Đã lưu thông tin lớp học.');

      try {
        await refresh();
      } catch (e) {
        notify('Đã lưu nhưng chưa làm mới: ' + e.message, 'error');
      }
    } catch (e) {
      setError(e.message);
    } finally {
      lock.current = false;
      setSaving(false);
    }
  };

  const handleDelete = item => {
    Alert.alert(
      'Xóa lớp học',
      `Bạn có chắc muốn xóa lớp ${item.name}?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            if (lock.current) return;
            lock.current = true;

            try {
              await deleteClass(item.id);
              notify('Đã xóa lớp học.');

              try {
                await refresh();
              } catch (e) {
                notify('Đã xóa nhưng chưa làm mới: ' + e.message, 'error');
              }
            } catch (e) {
              notify(e.message, 'error');
            } finally {
              lock.current = false;
            }
          },
        },
      ]
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={page}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[t.primary]}
            tintColor={t.primary}
          />
        }
      >
        <Heading theme={t} subtitle="Tổ chức sinh viên theo lớp học.">
          Lớp học
        </Heading>

        <View style={{
          backgroundColor: t.navy,
          borderRadius: 20,
          padding: 20,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 16,
        }}>
          <Ionicons name="library-outline" color={t.gold} size={44} />

          <View style={{ flex: 1 }}>
            <Text style={{
              color: '#FFFFFF',
              fontSize: 34,
              fontWeight: '800',
            }}>
              {String(classes.length).padStart(2, '0')}
            </Text>
            <Text style={{ color: t.gold, fontSize: 13 }}>
              Lớp đang quản lý
            </Text>
          </View>

          <View>
            <Text style={{
              color: '#FFFFFF',
              fontSize: 24,
              fontWeight: '800',
            }}>
              {classes.reduce((n, c) => n + Number(c.student_count), 0)}
            </Text>
            <Text style={{ color: '#D3DEEA', fontSize: 12 }}>
              Sinh viên
            </Text>
          </View>
        </View>

        <Section theme={t} title="Danh sách lớp" />

        <Button
          theme={t}
          title="Thêm lớp học"
          icon="add-circle-outline"
          onPress={() => open(null)}
          style={{ marginBottom: 15 }}
        />

        {classes.length === 0 && (
          <Empty theme={t} message="Chưa có lớp học." />
        )}

        {classes.map(c => (
          <ClassCard
            key={c.id}
            item={c}
            theme={t}
            onEdit={() => open(c)}
            onDelete={() => handleDelete(c)}
          />
        ))}
      </ScrollView>

      <Sheet
        theme={t}
        visible={visible}
        title={id ? 'Cập nhật lớp học' : 'Thêm lớp học mới'}
        busy={saving}
        onClose={() => setVisible(false)}
      >
        <Field
          theme={t}
          label="Tên lớp học *"
          value={name}
          onChangeText={setName}
          placeholder="VD: CDCNTT18B"
        />

        {!!error && (
          <Text style={{ color: t.danger, marginBottom: 12 }}>
            {error}
          </Text>
        )}

        <Button
          theme={t}
          title={saving ? 'Đang lưu...' : 'Lưu lớp học'}
          icon="checkmark"
          disabled={saving}
          onPress={handleSave}
        />
      </Sheet>
    </View>
  );
}
