
import React from 'react';
import {
  View, Text, ScrollView,
  TouchableOpacity, RefreshControl,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import {
  Card, Section, Progress, page, Empty,
} from '../components/UI';

export default function HomeScreen({
  theme: t, stats, onNavigate, refreshing, onRefresh,
}) {
  const shortcuts = [
    ['students', 'people-outline', 'Sinh viên', 'Danh sách & hồ sơ'],
    ['classes', 'library-outline', 'Lớp học', 'Quản lý lớp'],
    ['stats', 'bar-chart-outline', 'Thống kê', 'Kết quả học tập'],
    ['add', 'person-add-outline', 'Thêm mới', 'Hồ sơ sinh viên'],
  ];

  return (
    <ScrollView
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[t.primary]}
          tintColor={t.primary}
        />
      }
      contentContainerStyle={page}
      showsVerticalScrollIndicator={false}
    >
      <Text style={{
        color: t.goldText, fontSize: 12,
        fontWeight: '700', letterSpacing: 1,
      }}>
        HỌC VỤ / CDCNTT18B
      </Text>

      <Text style={{
        color: t.text, fontSize: 32,
        fontWeight: '800', letterSpacing: -1.1,
        marginTop: 7,
      }}>
        Xin chào, Khôi.
      </Text>

      <Text style={{ color: t.muted, marginTop: 5, marginBottom: 19 }}>
        Không gian quản lý sinh viên của bạn.
      </Text>

      <LinearGradient
        colors={t.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ borderRadius: 22, padding: 21, overflow: 'hidden' }}
      >
        <View style={{
          position: 'absolute', width: 150, height: 150,
          borderRadius: 75, borderWidth: 1,
          borderColor: '#FFFFFF22', right: -40, top: -40,
        }} />

        <View style={{
          position: 'absolute', width: 190, height: 190,
          borderRadius: 95, borderWidth: 1,
          borderColor: '#FFFFFF18', right: -60, top: -60,
        }} />

        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <Text style={{
            color: t.gold, fontWeight: '700',
            fontSize: 12, letterSpacing: 1,
          }}>
            TỔNG QUAN HỌC VỤ
          </Text>
          <Ionicons name="school-outline" size={34} color={t.gold} />
        </View>

        <Text style={{
          color: '#FFFFFF', fontSize: 42,
          fontWeight: '800', marginTop: 10,
        }}>
          {stats.total_students}
        </Text>

        <Text style={{ color: '#D3DEEA', fontSize: 14 }}>
          Sinh viên đang được quản lý
        </Text>

        <View style={{
          borderTopWidth: 1, borderColor: '#FFFFFF33',
          marginTop: 22, paddingTop: 16,
          flexDirection: 'row', gap: 12,
        }}>
          <View style={{ flex: 1 }}>
            <Text style={{
              color: '#FFFFFF', fontSize: 27, fontWeight: '800',
            }}>
              {String(stats.total_classes).padStart(2, '0')}
            </Text>
            <Text style={{ color: t.gold, fontSize: 12 }}>Lớp học</Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={{
              color: '#FFFFFF', fontSize: 27, fontWeight: '800',
            }}>
              {stats.total_students
                ? Number(stats.average_score).toFixed(2)
                : '—'}
            </Text>
            <Text style={{ color: t.gold, fontSize: 12 }}>
              Điểm trung bình
            </Text>
          </View>
        </View>
      </LinearGradient>

      <Section theme={t} title="Quản lý học vụ" />

      <View style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
      }}>
        {shortcuts.map(([key, icon, title, desc]) => (
          <TouchableOpacity
            key={key}
            accessibilityRole="button"
            onPress={() => onNavigate?.(
              key === 'add' ? 'students' : key,
              key === 'add'
            )}
            activeOpacity={0.8}
            style={{ width: '48.5%', marginBottom: 10 }}
          >
            <Card theme={t} style={{ marginBottom: 0, minHeight: 116 }}>
              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <Ionicons name={icon} size={25} color={t.primary} />

                <Ionicons
                  name="arrow-up-outline"
                  size={15}
                  color={t.goldText}
                  style={{ transform: [{ rotate: '45deg' }] }}
                />
              </View>

              <Text style={{
                color: t.text, fontSize: 15,
                fontWeight: '800', marginTop: 12,
              }}>
                {title}
              </Text>

              <Text style={{ color: t.muted, fontSize: 11, marginTop: 4 }}>
                {desc}
              </Text>
            </Card>
          </TouchableOpacity>
        ))}
      </View>

      <Section
        theme={t}
        title="Thành tích theo lớp"
        action="Chi tiết"
        onPress={() => onNavigate?.('stats')}
      />

      <Card theme={t}>
        {stats.classStats.length === 0 ? (
          <Empty theme={t} message="Chưa có lớp học." />
        ) : stats.classStats.map((item, i) => (
          <View key={item.id} style={{ marginTop: i ? 17 : 0 }}>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 7, gap: 10,
            }}>
              <Text style={{ color: t.text, fontWeight: '700', flex: 1 }}>
                {item.name}
              </Text>

              <Text style={{ color: t.muted, fontSize: 12 }}>
                {item.student_count} SV
              </Text>

              <Text style={{ color: t.goldText, fontWeight: '800' }}>
                {item.student_count
                  ? Number(item.average_score).toFixed(2)
                  : '—'}
              </Text>
            </View>

            <Progress
              theme={t}
              value={item.average_score * 10}
              color={t.secondary}
            />
          </View>
        ))}
      </Card>

      <Text style={{
        color: t.muted, textAlign: 'center',
        fontSize: 11, marginTop: 9,
      }}>
        Lê Ngọc Khôi · CDCNTT18B16
      </Text>
    </ScrollView>
  );
}
