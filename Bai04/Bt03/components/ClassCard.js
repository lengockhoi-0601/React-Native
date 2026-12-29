
import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, IconButton, Progress } from './UI';

export default function ClassCard({
  item, theme: t, onEdit, onDelete,
}) {
  const avg = Number(item.average_score) || 0;

  return (
    <Card theme={t} style={{ padding: 0, overflow: 'hidden' }}>
      <View style={{
        backgroundColor: t.navy,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      }}>
        <Ionicons name="library-outline" size={28} color={t.gold} />

        <View style={{ flex: 1 }}>
          <Text style={{
            color: '#FFFFFF',
            fontSize: 20,
            fontWeight: '800',
          }}>
            {item.name}
          </Text>

          <Text style={{
            color: '#C5D0E1',
            fontSize: 12,
            marginTop: 4,
          }}>
            Mã lớp: {item.id}
          </Text>
        </View>

        <Text style={{
          color: t.gold,
          fontSize: 25,
          fontWeight: '800',
        }}>
          {item.student_count}
        </Text>

        <Text style={{ color: '#C5D0E1', fontSize: 11 }}>SV</Text>
      </View>

      <View style={{ padding: 16 }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 9,
        }}>
          <Text style={{ color: t.muted, fontSize: 13 }}>
            Điểm trung bình
          </Text>

          <Text style={{
            color: t.text,
            fontSize: 23,
            fontWeight: '800',
          }}>
            {item.student_count ? avg.toFixed(2) : '—'}
          </Text>
        </View>

        <Progress theme={t} value={avg * 10} color={t.secondary} />

        <View style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          gap: 8,
          marginTop: 14,
        }}>
          <IconButton
            theme={t}
            icon="create-outline"
            label={'Sửa lớp ' + item.name}
            onPress={onEdit}
          />

          <IconButton
            theme={t}
            icon="trash-outline"
            label={'Xóa lớp ' + item.name}
            danger
            onPress={onDelete}
          />
        </View>
      </View>
    </Card>
  );
}
