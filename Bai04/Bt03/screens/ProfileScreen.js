
import React from 'react';
import { View, Text, ScrollView, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Card, Heading, Section, page } from '../components/UI';

export default function ProfileScreen({
  theme: t, dark, toggleDark,
}) {
  const info = [
    ['card-outline', 'Mã sinh viên', 'CDCNTT18B16'],
    ['school-outline', 'Lớp', 'CDCNTT18B'],
    ['document-text-outline', 'Bài thực hành', 'Bài 04 – BT03'],
    ['code-slash-outline', 'Công nghệ', 'React Native / Expo'],
    ['server-outline', 'Cơ sở dữ liệu', 'SQLite · expo-sqlite'],
    ['cube-outline', 'Phiên bản', 'University Elite 2.1'],
  ];

  return (
    <ScrollView
      contentContainerStyle={page}
      showsVerticalScrollIndicator={false}
    >
      <Heading theme={t} subtitle="Thông tin tác giả và tùy chỉnh ứng dụng.">
        Cá nhân
      </Heading>

      <LinearGradient
        colors={t.gradient}
        style={{ padding: 22, borderRadius: 24, overflow: 'hidden' }}
      >
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <Text style={{
            color: t.gold, fontSize: 11,
            letterSpacing: 1.4, fontWeight: '800',
          }}>
            KHOI STUDENT
          </Text>

          <Ionicons name="school-outline" size={28} color={t.gold} />
        </View>

        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 15,
          marginVertical: 23,
        }}>
          <View style={{
            width: 74,
            height: 74,
            borderRadius: 37,
            borderWidth: 2,
            borderColor: t.gold,
            backgroundColor: '#FFFFFF18',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Text style={{
              color: t.gold, fontSize: 29, fontWeight: '800',
            }}>
              LK
            </Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={{
              color: '#FFFFFF', fontSize: 23, fontWeight: '800',
            }}>
              Lê Ngọc Khôi
            </Text>

            <Text style={{
              color: '#D9E0EA', fontSize: 13, marginTop: 6,
            }}>
              Sinh viên · CDCNTT18B
            </Text>
          </View>
        </View>

        <View style={{
          borderTopWidth: 1,
          borderColor: '#FFFFFF33',
          paddingTop: 15,
        }}>
          <Text style={{
            color: t.gold, fontSize: 11, letterSpacing: 1,
          }}>
            MÃ SINH VIÊN
          </Text>

          <Text style={{
            color: '#FFFFFF', fontSize: 19,
            fontWeight: '700', marginTop: 5, letterSpacing: 1,
          }}>
            CDCNTT18B16
          </Text>
        </View>
      </LinearGradient>

      <Section theme={t} title="Thông tin bài thực hành" />

      <Card theme={t} style={{ paddingVertical: 4 }}>
        {info.map(([icon, label, value], i) => (
          <View key={label} style={{
            flexDirection: 'row',
            gap: 12,
            alignItems: 'center',
            paddingVertical: 14,
            borderColor: t.border,
            borderBottomWidth: i === info.length - 1 ? 0 : 1,
          }}>
            <View style={{
              width: 38,
              height: 38,
              backgroundColor: t.primarySoft,
              borderRadius: 11,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Ionicons name={icon} color={t.primary} size={20} />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={{ color: t.muted, fontSize: 12 }}>
                {label}
              </Text>

              <Text style={{
                color: t.text, fontSize: 14,
                fontWeight: '700', marginTop: 3,
              }}>
                {value}
              </Text>
            </View>
          </View>
        ))}
      </Card>

      <Section theme={t} title="Cài đặt" />

      <Card theme={t} style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      }}>
        <Ionicons
          name={dark ? 'moon' : 'sunny-outline'}
          color={t.primary}
          size={26}
        />

        <View style={{ flex: 1 }}>
          <Text style={{ color: t.text, fontWeight: '800' }}>
            Giao diện tối
          </Text>

          <Text style={{ color: t.muted, fontSize: 12, marginTop: 4 }}>
            Tự động lưu chế độ sáng / tối
          </Text>
        </View>

        <Switch
          value={dark}
          onValueChange={toggleDark}
          trackColor={{ false: t.border, true: t.primary }}
          thumbColor="#FFFFFF"
        />
      </Card>

      <Text style={{
        color: t.goldText,
        textAlign: 'center',
        fontWeight: '700',
        marginTop: 14,
      }}>
        University Elite 2.1 · Final Edition
      </Text>

      <Text style={{
        color: t.muted,
        fontSize: 12,
        textAlign: 'center',
        lineHeight: 20,
        marginTop: 6,
      }}>
        Excellence in Academic Management
        {'\n'}
        Designed by Lê Ngọc Khôi · 2026
      </Text>
    </ScrollView>
  );
}
