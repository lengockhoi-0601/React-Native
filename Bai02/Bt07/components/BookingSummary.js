import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../constants/theme';
import { formatMoney } from '../utils/format';

export default function BookingSummary({
  service,
  customerName,
  date,
  time,
  dark = false,
}) {
  const main = dark
    ? COLORS.goldLight
    : COLORS.primary;

  const muted = dark
    ? '#C5B99E'
    : COLORS.muted;

  const rows = [
    {
      icon: 'person-outline',
      label: 'Quý khách',
      value: customerName.trim() || 'Chưa cung cấp',
    },
    {
      icon: 'cut-outline',
      label: 'Dịch vụ',
      value: service.name,
    },
    {
      icon: 'calendar-outline',
      label: 'Ngày hẹn',
      value: date || 'Chưa chọn',
    },
    {
      icon: 'time-outline',
      label: 'Khung giờ',
      value: time || 'Chưa chọn',
    },
    {
      icon: 'hourglass-outline',
      label: 'Thời lượng',
      value: `${service.duration} phút`,
    },
  ];

  return (
    <View
      style={[
        styles.container,
        dark && styles.dark,
      ]}
    >
      <View style={styles.header}>
        <Ionicons
          name="receipt-outline"
          size={23}
          color={main}
        />

        <Text
          style={[
            styles.title,
            { color: main },
          ]}
        >
          Chi tiết lịch hẹn
        </Text>
      </View>

      {rows.map((item, index) => (
        <View
          key={item.label}
          style={[
            styles.row,
            index !== rows.length - 1 && {
              borderBottomWidth: 1,
              borderColor: dark
                ? '#4A6254'
                : '#EAE3D5',
            },
          ]}
        >
          <View style={styles.labelRow}>
            <Ionicons
              name={item.icon}
              size={17}
              color={
                dark
                  ? COLORS.goldLight
                  : COLORS.goldDark
              }
            />

            <Text
              style={[
                styles.label,
                { color: muted },
              ]}
            >
              {item.label}
            </Text>
          </View>

          <Text
            style={[
              styles.value,
              {
                color: dark
                  ? COLORS.white
                  : COLORS.primary,
              },
            ]}
          >
            {item.value}
          </Text>
        </View>
      ))}

      <View
        style={[
          styles.totalBox,
          dark && {
            backgroundColor: '#213D31',
            borderColor: COLORS.gold,
          },
        ]}
      >
        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.totalLabel,
              { color: muted },
            ]}
          >
            Tổng chi phí
          </Text>

          <Text
            style={[
              styles.total,
              { color: main },
            ]}
          >
            {formatMoney(service.price)}
          </Text>
        </View>

        <Ionicons
          name="wallet-outline"
          size={24}
          color={main}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.card,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 18,
  },

  dark: {
    backgroundColor: COLORS.primary,
    borderColor: '#657B68',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 12,
  },

  title: {
    fontFamily: FONTS.serif,
    fontSize: 21,
    fontWeight: 'bold',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
    gap: 15,
  },

  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  label: {
    fontSize: 12,
  },

  value: {
    flex: 1,
    textAlign: 'right',
    fontSize: 13,
    fontWeight: '600',
  },

  totalBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBE9DC',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 9,
    padding: 15,
    marginTop: 13,
    gap: 12,
  },

  totalLabel: {
    fontSize: 11,
    marginBottom: 6,
  },

  total: {
    fontFamily: FONTS.serif,
    fontSize: 28,
    fontWeight: 'bold',
  },
});