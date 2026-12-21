import React, {
  useState,
  useRef,
  useEffect,
} from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Image,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import {
  PageHeader,
  ActionButton,
} from '../components/BrandLogo';

import DateSelector from '../components/DateSelector';
import TimeSlot from '../components/TimeSlot';
import BookingSummary from '../components/BookingSummary';

import { COLORS, FONTS } from '../constants/theme';

import {
  getDates,
  TIME_SLOTS,
  formatMoney,
  isTimeUnavailable,
} from '../utils/format';

export default function BookingScreen({
  navigation,
  route,
}) {
  const { service } = route.params;

  const [date, setDate] = useState(
    () => getDates()[0].key
  );

  const [time, setTime] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [review, setReview] = useState(false);
  const [error, setError] = useState('');

  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      y: 0,
      animated: false,
    });
  }, [review]);

  const isBlocked = (slot) => {
    const mockBookedSlots = ['10:00', '14:30'];

    return (
      mockBookedSlots.includes(slot) ||
      isTimeUnavailable(
        date,
        slot,
        service.duration
      )
    );
  };

  const availableCount = TIME_SLOTS.filter(
    (slot) => !isBlocked(slot)
  ).length;

  const timeGroups = [
    {
      label: 'Buổi sáng',
      icon: 'sunny-outline',
      slots: TIME_SLOTS.filter(
        (slot) => slot < '12:00'
      ),
    },
    {
      label: 'Buổi chiều',
      icon: 'partly-sunny-outline',
      slots: TIME_SLOTS.filter(
        (slot) => slot >= '12:00'
      ),
    },
  ];

  function validate() {
    if (!time || isBlocked(time)) {
      setError(
        'Vui lòng chọn khung giờ còn trống.'
      );
      return false;
    }

    if (customerName.trim().length < 2) {
      setError(
        'Vui lòng nhập họ và tên hợp lệ.'
      );
      return false;
    }

    setError('');
    return true;
  }

  function handleReview() {
    if (validate()) {
      setReview(true);
    }
  }

  function handleConfirm() {
    if (!validate()) {
      setReview(false);
      return;
    }

    const booking = {
      service,
      date,
      time,
      customerName: customerName.trim(),
      code: `KB-${Date.now()
        .toString(36)
        .slice(-6)
        .toUpperCase()}`,
    };

    navigation.replace('Confirmation', {
      booking,
    });
  }

  function handleBack() {
    if (review) {
      setReview(false);
    } else {
      navigation.goBack();
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <PageHeader
        title={
          review
            ? 'Kiểm tra lịch hẹn'
            : 'Đặt lịch'
        }
        onBack={handleBack}
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }
      >
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.container}
        >
          <Text style={styles.title}>
            {review
              ? 'Kiểm tra thông tin'
              : 'Lịch hẹn của quý khách'}
          </Text>

          <Text style={styles.subtitle}>
            {review
              ? 'Vui lòng kiểm tra thông tin trước khi xác nhận.'
              : 'Lựa chọn thời gian phù hợp với lịch trình của quý khách.'}
          </Text>

          <View style={styles.progress}>
            <View style={styles.step}>
              <View style={styles.activeCircle}>
                {review ? (
                  <Ionicons
                    name="checkmark"
                    size={16}
                    color={COLORS.goldLight}
                  />
                ) : (
                  <Text style={styles.activeStepText}>
                    1
                  </Text>
                )}
              </View>

              <Text style={styles.stepLabel}>
                Đặt lịch
              </Text>
            </View>

            <View style={[
              styles.progressLine,
              review && {
                backgroundColor: COLORS.gold,
              },
            ]} />

            <View style={styles.step}>
              <View style={[
                styles.stepCircle,
                review && styles.activeCircle,
              ]}>
                <Text style={[
                  styles.stepText,
                  review && styles.activeStepText,
                ]}>
                  2
                </Text>
              </View>

              <Text style={styles.stepLabel}>
                Kiểm tra
              </Text>
            </View>
          </View>

          <View style={styles.serviceBox}>
            <Image
              source={{ uri: service.image }}
              style={styles.serviceImage}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.serviceName}>
                {service.name}
              </Text>

              <Text style={styles.serviceDuration}>
                {service.duration} phút
              </Text>

              <Text style={styles.servicePrice}>
                {formatMoney(service.price)}
              </Text>
            </View>
          </View>

          {!review ? (
            <>
              <View style={styles.sectionHeader}>
                <Ionicons
                  name="calendar-outline"
                  size={22}
                  color={COLORS.goldDark}
                />

                <Text style={styles.sectionTitle}>
                  Chọn ngày
                </Text>
              </View>

              <DateSelector
                selected={date}
                onSelect={(value) => {
                  setDate(value);
                  setTime('');
                  setError('');
                }}
              />

              <View style={[
                styles.sectionHeader,
                { marginTop: 25 },
              ]}>
                <Ionicons
                  name="time-outline"
                  size={22}
                  color={COLORS.goldDark}
                />

                <Text style={styles.sectionTitle}>
                  Chọn khung giờ
                </Text>
              </View>

              <View style={styles.availableRow}>
                <View style={[
                  styles.statusDot,
                  !availableCount && {
                    backgroundColor: COLORS.error,
                  },
                ]} />

                <Text style={styles.availableText}>
                  {availableCount > 0
                    ? `Còn ${availableCount} khung giờ phù hợp`
                    : 'Không còn khung giờ phù hợp'}
                </Text>
              </View>

              {timeGroups.map((group) => (
                <View
                  key={group.label}
                  style={styles.timeSection}
                >
                  <View style={styles.groupHeader}>
                    <Ionicons
                      name={group.icon}
                      size={20}
                      color={COLORS.goldDark}
                    />

                    <Text style={styles.groupTitle}>
                      {group.label}
                    </Text>
                  </View>

                  <View style={styles.timeGrid}>
                    {group.slots.map((slot) => (
                      <TimeSlot
                        key={slot}
                        time={slot}
                        selected={time === slot}
                        disabled={isBlocked(slot)}
                        onPress={() => {
                          setTime(slot);
                          setError('');
                        }}
                      />
                    ))}
                  </View>
                </View>
              ))}

              <Text style={styles.help}>
                Các khung giờ gạch ngang không thể đặt.
              </Text>

              {availableCount === 0 && (
                <View style={styles.notice}>
                  <Ionicons
                    name="information-circle-outline"
                    size={20}
                    color={COLORS.goldDark}
                  />
                  <Text style={styles.noticeText}>
                    Quý khách vui lòng chọn ngày khác.
                  </Text>
                </View>
              )}

              <View style={[
                styles.sectionHeader,
                { marginTop: 22 },
              ]}>
                <Ionicons
                  name="person-outline"
                  size={21}
                  color={COLORS.goldDark}
                />

                <Text style={styles.sectionTitle}>
                  Thông tin quý khách
                </Text>
              </View>

              <Text style={styles.label}>
                Họ và tên
              </Text>

              <View style={styles.inputBox}>
                <Ionicons
                  name="person-outline"
                  size={20}
                  color={COLORS.goldDark}
                />

                <TextInput
                  value={customerName}
                  onChangeText={(value) => {
                    setCustomerName(value);
                    setError('');
                  }}
                  placeholder="Nhập họ và tên quý khách"
                  placeholderTextColor={COLORS.muted}
                  maxLength={80}
                  autoCapitalize="words"
                  accessibilityLabel="Họ và tên quý khách"
                  style={styles.input}
                />
              </View>
            </>
          ) : (
            <Pressable
              onPress={() => setReview(false)}
              style={styles.editButton}
            >
              <Ionicons
                name="create-outline"
                size={20}
                color={COLORS.primary}
              />

              <Text style={styles.editText}>
                Chỉnh sửa ngày, giờ và thông tin quý khách
              </Text>

              <Ionicons
                name="chevron-forward"
                size={17}
                color={COLORS.primary}
              />
            </Pressable>
          )}

          {!!error && (
            <View
              accessibilityRole="alert"
              style={styles.error}
            >
              <Ionicons
                name="alert-circle-outline"
                size={20}
                color={COLORS.error}
              />

              <Text style={styles.errorText}>
                {error}
              </Text>
            </View>
          )}

          <View style={{ marginTop: 24 }}>
            <BookingSummary
              service={service}
              customerName={customerName}
              date={date}
              time={time}
            />
          </View>

          <View style={styles.notice}>
            <Ionicons
              name="information-circle-outline"
              size={19}
              color={COLORS.goldDark}
            />

            <Text style={styles.noticeText}>
              Lịch hẹn và chi phí chỉ mang tính mô phỏng,
              không yêu cầu thanh toán thực tế.
            </Text>
          </View>
        </ScrollView>

        <View style={styles.bottom}>
          <ActionButton
            title={
              review
                ? 'Xác nhận đặt lịch'
                : 'Kiểm tra lịch hẹn'
            }
            icon={
              review
                ? 'checkmark-circle-outline'
                : 'arrow-forward'
            }
            onPress={
              review
                ? handleConfirm
                : handleReview
            }
          />

          {review && (
            <ActionButton
              title="Thay đổi thông tin"
              outline
              icon="create-outline"
              onPress={() => setReview(false)}
            />
          )}
        </View>
      </KeyboardAvoidingView>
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
  title: {
    fontFamily: FONTS.serif,
    fontSize: 34,
    fontWeight: 'bold',
    lineHeight: 41,
    color: COLORS.primary,
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },
  progress: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 23,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  stepCircle: {
    width: 29,
    height: 29,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.card,
  },
  activeCircle: {
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    color: COLORS.muted,
    fontWeight: '600',
    fontSize: 12,
  },
  activeStepText: {
    color: COLORS.goldLight,
    fontWeight: '700',
    fontSize: 12,
  },
  stepLabel: {
    color: COLORS.primary,
    fontWeight: '500',
    fontSize: 12,
  },
  progressLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: 12,
  },
  serviceBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    padding: 12,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    marginBottom: 24,
  },
  serviceImage: {
    width: 84,
    height: 95,
    borderRadius: 8,
    backgroundColor: COLORS.border,
  },
  serviceName: {
    fontFamily: FONTS.serif,
    fontSize: 23,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  serviceDuration: {
    fontSize: 12,
    color: COLORS.muted,
    marginVertical: 7,
  },
  servicePrice: {
    fontFamily: FONTS.serif,
    fontSize: 21,
    fontWeight: 'bold',
    color: COLORS.goldDark,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 15,
  },
  sectionTitle: {
    fontFamily: FONTS.serif,
    fontSize: 25,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  availableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 13,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.success,
  },
  availableText: {
    color: COLORS.muted,
    fontSize: 12,
  },
  timeSection: {
    padding: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    marginBottom: 12,
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 13,
  },
  groupTitle: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    gap: 8,
  },
  help: {
    fontSize: 11,
    color: COLORS.muted,
    lineHeight: 18,
  },
  label: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 9,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    minHeight: 54,
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    backgroundColor: COLORS.card,
  },
  input: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 12,
    color: COLORS.primary,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 9,
    padding: 15,
    backgroundColor: '#E0E7DA',
  },
  editText: {
    flex: 1,
    color: COLORS.primary,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '500',
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    padding: 13,
    borderRadius: 8,
    backgroundColor: '#EAE5D8',
    marginTop: 16,
  },
  noticeText: {
    flex: 1,
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 18,
  },
  error: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: '#F8E6E1',
    borderRadius: 9,
    padding: 13,
    marginTop: 15,
  },
  errorText: {
    flex: 1,
    color: COLORS.error,
    fontSize: 12,
    lineHeight: 18,
  },
  bottom: {
    backgroundColor: COLORS.card,
    padding: 17,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    gap: 9,
  },
});