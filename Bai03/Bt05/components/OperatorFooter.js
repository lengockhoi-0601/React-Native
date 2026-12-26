
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import {
  Feather,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

import { COLORS } from '../constants/theme';

const technologies = [
  'React Native',
  'Expo',
  'AppState',
  'NetInfo',
];

const studentInfo = [
  {
    label: 'MÔN HỌC',
    value: 'React Native',
  },
  {
    label: 'CHỦ ĐỀ',
    value: 'Bài 03 · Sử dụng API',
  },
  {
    label: 'BÀI THỰC HÀNH',
    value: 'BT05',
  },
];

export default function OperatorFooter() {
  return (
    <View style={styles.container}>

      {/* SECTION HEADER */}
      <View style={styles.header}>

        <Text style={styles.section}>
          06 / MISSION OPERATOR
        </Text>

        <MaterialCommunityIcons
          name="fingerprint"
          size={25}
          color={COLORS.primary}
        />

      </View>

      <View style={styles.divider} />

      {/* STUDENT IDENTITY */}
      <View style={styles.profile}>

        <View style={styles.avatar}>
          <Text style={styles.initials}>
            LK
          </Text>
        </View>

        <View style={styles.info}>

          <Text style={styles.role}>
            DESIGNED & DEVELOPED BY
          </Text>

          <Text style={styles.name}>
            Lê Ngọc Khôi
          </Text>

          <Text style={styles.studentId}>
            CDCNTT18B16
          </Text>

        </View>

        <MaterialCommunityIcons
          name="shield-check-outline"
          size={27}
          color={COLORS.primary}
        />

      </View>

      {/* ASSIGNMENT INFORMATION */}
      <View style={styles.details}>

        {studentInfo.map((item, index) => (
          <View
            key={item.label}
            style={[
              styles.detailRow,
              index < studentInfo.length - 1 &&
                styles.detailBorder,
            ]}
          >

            <Text style={styles.detailLabel}>
              {item.label}
            </Text>

            <Text style={[
              styles.detailValue,
              item.value === 'BT05' && {
                color: COLORS.primary,
              },
            ]}>
              {item.value}
            </Text>

          </View>
        ))}

      </View>

      <Text style={styles.assignment}>
        Bài 05 · Ứng dụng giám sát trạng thái thiết bị
      </Text>

      {/* TECHNOLOGY STACK */}
      <View style={styles.techContainer}>

        {technologies.map(tech => (
          <View key={tech} style={styles.techBadge}>

            <Text style={styles.techText}>
              {tech}
            </Text>

          </View>
        ))}

      </View>

      <View style={styles.divider} />

      {/* BRAND FOOTER */}
      <View style={styles.brandSection}>

        <View style={styles.brandLogo}>

          <MaterialCommunityIcons
            name="radar"
            size={30}
            color={COLORS.primary}
          />

        </View>

        <Text style={styles.brand}>
          Khoi DeviceStateApp
        </Text>

        <Text style={styles.slogan}>
          Monitor. Connect. Control.
        </Text>

        <Text style={styles.copyright}>
          © {new Date().getFullYear()} Lê Ngọc Khôi
          {' '}· Version 1.1.0
        </Text>

        <View style={styles.madeWith}>

          <Feather
            name="code"
            size={13}
            color={COLORS.dim}
          />

          <Text style={styles.madeWithText}>
            Made with passion & technology.
          </Text>

        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    marginTop: 28,
    padding: 18,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  section: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 18,
  },

  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 13,
    backgroundColor: '#12304A',
    borderWidth: 1,
    borderColor: COLORS.primary + '66',
    alignItems: 'center',
    justifyContent: 'center',
  },

  initials: {
    color: COLORS.primary,
    fontSize: 26,
    fontWeight: '900',
  },

  info: {
    flex: 1,
    minWidth: 0,
  },

  role: {
    color: COLORS.dim,
    fontSize: 9,
    letterSpacing: 0.5,
    fontWeight: '600',
  },

  name: {
    color: COLORS.white,
    fontSize: 19,
    fontWeight: '900',
    marginVertical: 5,
  },

  studentId: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
  },

  details: {
    backgroundColor: COLORS.background,
    borderRadius: 10,
    paddingHorizontal: 12,
    marginTop: 20,
  },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 13,
  },

  detailBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  detailLabel: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '600',
  },

  detailValue: {
    flexShrink: 1,
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'right',
  },

  assignment: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 16,
  },

  techContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 12,
  },

  techBadge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 5,
    backgroundColor: '#102B40',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  techText: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '600',
  },

  brandSection: {
    alignItems: 'center',
  },

  brandLogo: {
    width: 48,
    height: 48,
    backgroundColor: '#102B40',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.primary + '40',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },

  brand: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0.5,
    textAlign: 'center',
  },

  slogan: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 7,
  },

  copyright: {
    color: COLORS.dim,
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 17,
    marginTop: 15,
  },

  madeWith: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },

  madeWithText: {
    color: COLORS.dim,
    fontSize: 10,
  },

});
