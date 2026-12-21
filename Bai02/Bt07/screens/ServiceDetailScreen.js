import React from 'react';

import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import {
  PageHeader,
  ActionButton,
} from '../components/BrandLogo';

import { COLORS, FONTS } from '../constants/theme';
import { formatMoney } from '../utils/format';

export default function ServiceDetailScreen({
  navigation,
  route,
}) {
  const { service } = route.params;

  return (
    <SafeAreaView style={styles.safe}>
      <PageHeader
        title="Chi tiết dịch vụ"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <ImageBackground
          source={{ uri: service.image }}
          style={styles.hero}
          imageStyle={{ borderRadius: 13 }}
        >
          <LinearGradient
            colors={[
              'transparent',
              'rgba(10,32,24,0.98)',
            ]}
            style={styles.gradient}
          >
            <Text style={styles.heroCategory}>
              {service.category.toUpperCase()}
            </Text>

            <Text style={styles.heroTitle}>
              {service.name}
            </Text>

            <Text style={styles.heroSubtitle}>
              {service.subtitle}
            </Text>
          </LinearGradient>
        </ImageBackground>

        <View style={styles.infoCard}>
          <View style={styles.infoItem}>
            <Ionicons
              name="time-outline"
              size={23}
              color={COLORS.goldDark}
            />
            <Text style={styles.label}>
              Thời lượng
            </Text>
            <Text style={styles.value}>
              {service.duration} phút
            </Text>
          </View>

          <View style={styles.verticalLine} />

          <View style={styles.infoItem}>
            <Ionicons
              name="wallet-outline"
              size={23}
              color={COLORS.goldDark}
            />
            <Text style={styles.label}>
              Chi phí
            </Text>
            <Text style={styles.value}>
              {formatMoney(service.price)}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Về dịch vụ
        </Text>

        <Text style={styles.description}>
          {service.description}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>
          Dịch vụ bao gồm
        </Text>

        <View style={styles.includes}>
          {service.includes.map((item, index) => (
            <View
              key={item}
              style={[
                styles.includeRow,
                index !== service.includes.length - 1 &&
                  styles.includeBorder,
              ]}
            >
              <View style={styles.checkCircle}>
                <Ionicons
                  name="checkmark"
                  size={17}
                  color={COLORS.goldLight}
                />
              </View>

              <Text style={styles.includeText}>
                {item}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.note}>
          <Ionicons
            name="calendar-outline"
            size={23}
            color={COLORS.goldDark}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.noteTitle}>
              Đặt lịch theo nhu cầu
            </Text>

            <Text style={styles.noteText}>
              Quý khách có thể lựa chọn ngày, giờ
              và kiểm tra thông tin trước khi xác nhận.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerPrice}>
          <Text style={styles.label}>
            Tổng chi phí
          </Text>

          <Text style={styles.price}>
            {formatMoney(service.price)}
          </Text>
        </View>

        <ActionButton
          title="Đặt lịch ngay"
          icon="calendar-outline"
          onPress={() =>
            navigation.navigate('Booking', { service })
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    padding: 18,
    paddingBottom: 25,
  },
  hero: {
    height: 340,
    borderRadius: 13,
    overflow: 'hidden',
    backgroundColor: COLORS.primary,
  },
  gradient: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 23,
  },
  heroCategory: {
    color: COLORS.goldLight,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '700',
    marginBottom: 10,
  },
  heroTitle: {
    color: COLORS.white,
    fontFamily: FONTS.serif,
    fontSize: 37,
    lineHeight: 42,
    fontWeight: 'bold',
  },
  heroSubtitle: {
    color: COLORS.goldLight,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 10,
  },
  infoCard: {
    flexDirection: 'row',
    paddingVertical: 21,
    marginVertical: 24,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  verticalLine: {
    width: 1,
    backgroundColor: COLORS.border,
  },
  label: {
    color: COLORS.muted,
    fontSize: 12,
  },
  value: {
    fontFamily: FONTS.serif,
    fontSize: 23,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  sectionTitle: {
    fontFamily: FONTS.serif,
    fontSize: 27,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: COLORS.muted,
    lineHeight: 25,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 25,
  },
  includes: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    borderRadius: 11,
    paddingHorizontal: 16,
  },
  includeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 12,
  },
  includeBorder: {
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  checkCircle: {
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  includeText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 20,
  },
  note: {
    marginTop: 23,
    borderRadius: 10,
    padding: 15,
    backgroundColor: '#EAE5D8',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  noteTitle: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 6,
  },
  noteText: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 20,
  },
  footer: {
    padding: 17,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    gap: 11,
  },
  footerPrice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    color: COLORS.primary,
    fontFamily: FONTS.serif,
    fontSize: 28,
    fontWeight: 'bold',
  },
});