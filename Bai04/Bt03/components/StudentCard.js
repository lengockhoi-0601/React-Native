
import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, IconButton, Progress } from './UI';
import { getGrade, gradeColor } from '../constants/theme';

export default function StudentCard({
  student, theme: t, onEdit, onDelete, onDetail,
}) {
  const initials = student.fullname
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map(w => w[0])
    .join('')
    .toUpperCase();

  const color = gradeColor(student.score, t);

  return (
    <Card theme={t} style={{ padding: 15 }}>
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 11,
      }}>
        <View style={{
          width: 49,
          height: 49,
          borderRadius: 15,
          backgroundColor: t.goldSoft,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '800',
            color: t.goldText,
          }}>
            {initials}
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: '800',
            color: t.text,
          }}>
            {student.fullname}
          </Text>

          <Text style={{
            color: t.muted,
            fontSize: 12,
            marginTop: 4,
          }}>
            {student.code}
          </Text>
        </View>

        <View style={{
          alignItems: 'center',
          paddingHorizontal: 9,
        }}>
          <Text style={{
            fontSize: 25,
            fontWeight: '800',
            color,
          }}>
            {Number(student.score).toFixed(1)}
          </Text>

          <Text style={{ fontSize: 10, color }}>/ 10</Text>
        </View>
      </View>

      <View style={{ marginTop: 14, gap: 8 }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 7,
        }}>
          <Ionicons
            name="school-outline"
            size={15}
            color={t.muted}
          />

          <Text style={{
            color: t.text,
            fontWeight: '600',
            fontSize: 13,
          }}>
            {student.class_name}
          </Text>

          <Text style={{
            marginLeft: 'auto',
            color,
            fontSize: 12,
            fontWeight: '800',
          }}>
            {getGrade(student.score)}
          </Text>
        </View>

        <Progress
          theme={t}
          value={student.score * 10}
          color={color}
        />

        <View style={{
          flexDirection: 'row',
          gap: 7,
          alignItems: 'center',
        }}>
          <Ionicons name="mail-outline" size={15} color={t.muted} />

          <Text style={{ color: t.muted, fontSize: 12, flex: 1 }}>
            {student.email || 'Chưa có email'}
          </Text>
        </View>

        <View style={{
          flexDirection: 'row',
          gap: 7,
          alignItems: 'center',
        }}>
          <Ionicons name="call-outline" size={15} color={t.muted} />

          <Text style={{ color: t.muted, fontSize: 12, flex: 1 }}>
            {student.phone || 'Chưa có số điện thoại'}
          </Text>
        </View>
      </View>

      <View style={{
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 8,
        borderTopWidth: 1,
        borderColor: t.border,
        marginTop: 13,
        paddingTop: 10,
      }}>
        <IconButton
          theme={t}
          icon="eye-outline"
          label={'Xem hồ sơ ' + student.fullname}
          onPress={onDetail}
        />

        <IconButton
          theme={t}
          icon="create-outline"
          label={'Sửa ' + student.fullname}
          onPress={onEdit}
        />

        <IconButton
          theme={t}
          icon="trash-outline"
          label={'Xóa ' + student.fullname}
          danger
          onPress={onDelete}
        />
      </View>
    </Card>
  );
}
