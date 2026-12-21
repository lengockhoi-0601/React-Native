import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  Animated,
  StyleSheet,
  Platform,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import BrandLogo, {
  ActionButton,
} from '../components/BrandLogo';

import BookingSummary from '../components/BookingSummary';
import { COLORS, FONTS } from '../constants/theme';

export default function ConfirmationScreen({
  navigation,
  route,
}) {
  const { booking } = route.params;

  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  const scale = useRef(
    new Animated.Value(0.7)
  ).current;

  useEffect(() => {
    const animation = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 550,
        useNativeDriver: Platform.OS !== 'web',
      }),

      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        useNativeDriver: Platform.OS !== 'web',
      }),
    ]);

    animation.start();

    return () => animation.stop();
  }, [opacity, scale]);

  function goHome() {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.topBrand}>
          <BrandLogo />
        </View>

        <Animated.View
          style={[
            styles.successCircle,
            {
              opacity,
              transform: [{ scale }],
            },
          ]}
        >
          <View style={styles.innerCircle}>
            <Ionicons
              name="checkmark"
              size={40}
              color={COLORS.goldLight}
            />
          </View>
        </Animated.View>

        <Text style={styles.eyebrow}>
          RESERVATION CONFIRMED
        </Text>

        <Text style={styles.title}>
          Hẹn gặp
          {'\n'}quý khách!
        </Text>

        <Text style={styles.message}>
          Cảm ơn {booking.customerName} đã tin tưởng
          và lựa chọn KHOI BARBER. Lịch hẹn của quý khách
          đã được xác nhận thành công.
        </Text>

        <Animated.View
          style={[
            styles.ticket,
            { opacity },
          ]}
        >
          <View style={styles.ticketHeader}>
            <View style={styles.monogramOuter}>
              <View style={styles.monogramInner}>
                <Text style={styles.monogram}>
                  KB
                </Text>
              </View>
            </View>

            <Text style={styles.ticketTitle}>
              The Gentleman Pass
            </Text>

            <Text style={styles.ticketSubtitle}>
              KHOI BARBER · PRIVATE RESERVATION
            </Text>
          </View>

          <View style={styles.ticketLine} />

          <BookingSummary
            service={booking.service}
            customerName={booking.customerName}
            date={booking.date}
            time={booking.time}
            dark
          />

          <View style={styles.separator}>
            <View style={styles.cutLeft} />
            <View style={styles.dashed} />
            <View style={styles.cutRight} />
          </View>

          <Text style={styles.codeLabel}>
            MÃ ĐẶT LỊCH
          </Text>

          <Text
            selectable
            style={styles.bookingCode}
          >
            {booking.code}
          </Text>

          <View style={styles.barcode}>
            {Array.from(
              { length: 42 },
              (_, index) => (
                <View
                  key={index}
                  style={{
                    width: index % 4 === 0
                      ? 3
                      : 1.5,
                    height: 29,
                    backgroundColor: COLORS.goldLight,
                    marginRight: 2,
                  }}
                />
              )
            )}
          </View>

          <Text style={styles.mockCode}>
            Mã vạch minh họa — không dùng để quét
          </Text>
        </Animated.View>

        <View style={styles.notice}>
          <Ionicons
            name="information-circle-outline"
            size={23}
            color={COLORS.goldDark}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.noticeTitle}>
              Thông tin lịch hẹn
            </Text>

            <Text style={styles.noticeText}>
              Lịch hẹn này được tạo nhằm minh họa
              quy trình đặt lịch và không phải lịch hẹn
              tại một cửa hàng thực tế.
            </Text>
          </View>
        </View>

        <Text style={styles.signature}>
          Timeless Style. Refined Gentlemen.
        </Text>

        <Text style={styles.author}>
          Thiết kế & phát triển bởi Lê Ngọc Khôi
        </Text>

        <Text style={styles.studentId}>
          CDCNTT18B16 · BookingApp
        </Text>
      </ScrollView>

      <View style={styles.bottom}>
        <ActionButton
          title="Về trang chủ"
          icon="home-outline"
          onPress={goHome}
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
    padding: 20,
    paddingBottom: 30,
  },

  topBrand: {
    alignItems: 'center',
    marginTop: 7,
    marginBottom: 32,
  },

  successCircle: {
    height: 94,
    width: 94,
    alignSelf: 'center',
    borderRadius: 47,
    backgroundColor: '#E0E8DA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 22,
  },

  innerCircle: {
    height: 72,
    width: 72,
    borderRadius: 36,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.gold,
  },

  eyebrow: {
    textAlign: 'center',
    color: COLORS.goldDark,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
  },

  title: {
    fontFamily: FONTS.serif,
    fontSize: 39,
    color: COLORS.primary,
    lineHeight: 45,
    textAlign: 'center',
    fontWeight: 'bold',
    marginVertical: 13,
  },

  message: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 22,
    color: COLORS.muted,
    marginBottom: 25,
  },

  ticket: {
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: 17,
    padding: 17,
  },

  ticketHeader: {
    alignItems: 'center',
    paddingVertical: 10,
  },

  monogramOuter: {
    borderWidth: 1,
    borderColor: COLORS.gold,
    width: 63,
    height: 73,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  monogramInner: {
    borderWidth: 0.7,
    borderColor: COLORS.gold,
    width: 54,
    height: 64,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },

  monogram: {
    fontFamily: FONTS.serif,
    color: COLORS.goldLight,
    fontSize: 28,
    letterSpacing: -3,
    paddingRight: 3,
  },

  ticketTitle: {
    fontFamily: FONTS.serif,
    fontStyle: 'italic',
    fontSize: 26,
    textAlign: 'center',
    color: COLORS.goldLight,
  },

  ticketSubtitle: {
    fontSize: 9,
    letterSpacing: 1.5,
    color: '#D0C3A9',
    textAlign: 'center',
    marginTop: 10,
  },

  ticketLine: {
    height: 1,
    backgroundColor: '#587265',
    marginVertical: 16,
  },

  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 15,
    marginHorizontal: -18,
  },

  dashed: {
    flex: 1,
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.gold,
  },

  cutLeft: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginLeft: -10,
    backgroundColor: COLORS.background,
  },

  cutRight: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: -10,
    backgroundColor: COLORS.background,
  },

  codeLabel: {
    textAlign: 'center',
    color: '#CABD9F',
    fontSize: 10,
    letterSpacing: 2,
  },

  bookingCode: {
    color: COLORS.goldLight,
    fontSize: 29,
    fontFamily: FONTS.serif,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 3,
    marginTop: 9,
  },

  barcode: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
  },

  mockCode: {
    color: '#CABD9F',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 10,
  },

  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 13,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 16,
    marginTop: 23,
  },

  noticeTitle: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 7,
  },

  noticeText: {
    fontSize: 12,
    lineHeight: 19,
    color: COLORS.muted,
  },

  signature: {
    fontFamily: FONTS.serif,
    color: COLORS.primary,
    textAlign: 'center',
    fontStyle: 'italic',
    fontSize: 16,
    marginTop: 30,
  },

  author: {
    color: COLORS.muted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 8,
  },

  studentId: {
    color: COLORS.muted,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 6,
  },

  bottom: {
    padding: 18,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
});