
import React from 'react';
import {
  View, Text, ScrollView, RefreshControl,
} from 'react-native';

import Svg, { Circle } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';

import {
  Card, Heading, Section, Progress, Empty, page,
} from '../components/UI';

export default function StatisticsScreen({
  theme: t, stats, refreshing, onRefresh,
}) {
  const grades = [
    ['Xuất sắc', stats.grades.excellent, t.purple],
    ['Giỏi', stats.grades.good, t.success],
    ['Khá', stats.grades.fair, t.primary],
    ['Trung bình', stats.grades.average, t.warning],
    ['Yếu', stats.grades.weak, t.danger],
  ];

  const total = Number(stats.total_students) || 0;
  const avg = Number(stats.average_score) || 0;

  // Tính toán biểu đồ Donut
  const radius = 51;
  const circumference = 2 * Math.PI * radius;

  const arcs = grades.map(([label, count, color], i) => {
    const length = total
      ? Number(count) / total * circumference
      : 0;

    const offset = total
      ? grades.slice(0, i)
          .reduce((n, g) => n + Number(g[1]), 0)
          / total * circumference
      : 0;

    return { label, color, length, offset };
  });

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
      <Heading
        theme={t}
        subtitle="Theo dõi kết quả học tập từ dữ liệu SQLite."
      >
        Thống kê học vụ
      </Heading>

      <Card theme={t} style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 18,
        padding: 20,
      }}>
        <View style={{
          height: 106,
          width: 106,
          borderRadius: 53,
          borderWidth: 7,
          borderColor: t.secondary,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: t.goldSoft,
        }}>
          <Text style={{
            color: t.text,
            fontSize: 30,
            fontWeight: '800',
          }}>
            {total ? avg.toFixed(2) : '—'}
          </Text>
          <Text style={{ fontSize: 11, color: t.muted }}>/ 10</Text>
        </View>

        <View style={{ flex: 1, gap: 8 }}>
          <Text style={{
            color: t.text, fontSize: 16, fontWeight: '800',
          }}>
            Điểm trung bình
          </Text>

          <Text style={{ color: t.muted, fontSize: 12 }}>
            {total} sinh viên · {stats.total_classes} lớp
          </Text>

          <Progress
            theme={t}
            value={avg * 10}
            color={t.secondary}
          />

          <View style={{
            flexDirection: 'row', alignItems: 'center', gap: 6,
          }}>
            <Ionicons
              name="trophy-outline"
              color={t.goldText}
              size={17}
            />
            <Text style={{
              color: t.goldText, fontWeight: '700', fontSize: 12,
            }}>
              Cao nhất: {total
                ? Number(stats.highest_score).toFixed(1)
                : '—'}
            </Text>
          </View>
        </View>
      </Card>

      {/* BIỂU ĐỒ DONUT */}

      <Section theme={t} title="Phân loại học lực" />

      <Card theme={t}>
        <View style={{ alignItems: 'center', marginBottom: 20 }}>
          <View style={{
            width: 144, height: 144,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <Svg
              width={144}
              height={144}
              viewBox="0 0 144 144"
              style={{ position: 'absolute' }}
            >
              <Circle
                cx={72}
                cy={72}
                r={radius}
                stroke={t.border}
                strokeWidth={19}
                fill="none"
              />

              {arcs.filter(a => a.length > 0).map(a => (
                <Circle
                  key={a.label}
                  cx={72}
                  cy={72}
                  r={radius}
                  stroke={a.color}
                  strokeWidth={19}
                  fill="none"
                  strokeDasharray={
                    a.length >= circumference - 0.001
                      ? undefined
                      : [
                          a.length,
                          Math.max(0, circumference - a.length),
                        ]
                  }
                  strokeDashoffset={-a.offset}
                  transform="rotate(-90 72 72)"
                />
              ))}
            </Svg>

            <Text style={{
              color: t.text, fontSize: 30, fontWeight: '800',
            }}>
              {total}
            </Text>
            <Text style={{ color: t.muted, fontSize: 11 }}>
              Sinh viên
            </Text>
          </View>
        </View>

        {grades.map(([label, count, color]) => {
          const percent = total
            ? Number(count) / total * 100
            : 0;

          return (
            <View key={label} style={{ marginBottom: 14 }}>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
                marginBottom: 8,
              }}>
                <View style={{
                  width: 9, height: 9,
                  borderRadius: 5, backgroundColor: color,
                }} />

                <Text style={{ color: t.text, flex: 1, fontWeight: '600' }}>
                  {label}
                </Text>

                <Text style={{ color: t.muted, fontSize: 12 }}>
                  {count} SV · {percent.toFixed(0)}%
                </Text>
              </View>

              <Progress theme={t} value={percent} color={color} />
            </View>
          );
        })}
      </Card>

      {/* THỐNG KÊ THEO LỚP */}

      <Section theme={t} title="Kết quả từng lớp" />

      <Card theme={t} style={{ padding: 12 }}>
        <View style={{
          flexDirection: 'row',
          paddingVertical: 10,
          borderBottomWidth: 1,
          borderColor: t.border,
        }}>
          <Text style={{
            flex: 1, color: t.muted, fontSize: 12, fontWeight: '700',
          }}>
            Lớp học
          </Text>

          <Text style={{
            width: 66, textAlign: 'center',
            color: t.muted, fontSize: 12, fontWeight: '700',
          }}>
            Số SV
          </Text>

          <Text style={{
            width: 78, textAlign: 'right',
            color: t.muted, fontSize: 12, fontWeight: '700',
          }}>
            Điểm TB
          </Text>
        </View>

        {stats.classStats.length === 0 ? (
          <Empty theme={t} message="Chưa có lớp học." />
        ) : stats.classStats.map((c, i) => (
          <View key={c.id} style={{
            paddingVertical: 14,
            borderBottomWidth: i === stats.classStats.length - 1 ? 0 : 1,
            borderColor: t.border,
          }}>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 9,
            }}>
              <Text style={{
                flex: 1, color: t.text,
                fontSize: 14, fontWeight: '800',
              }}>
                {c.name}
              </Text>

              <Text style={{
                width: 66, textAlign: 'center',
                color: t.text, fontSize: 14,
              }}>
                {c.student_count}
              </Text>

              <Text style={{
                width: 78, textAlign: 'right',
                color: t.primary, fontWeight: '800', fontSize: 16,
              }}>
                {c.student_count
                  ? Number(c.average_score).toFixed(2)
                  : '—'}
              </Text>
            </View>

            <Progress
              theme={t}
              value={c.average_score * 10}
              color={t.secondary}
            />
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}
