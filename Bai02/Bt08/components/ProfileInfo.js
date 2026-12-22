
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
  useWindowDimensions,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { useApp } from '../context/AppContext';
import { STUDENT } from '../constants/theme';

import {
  destinations,
  categories,
} from '../data/destinations';

export default function ProfileInfo() {
  const { theme, favoriteCount } = useApp();
  const { width } = useWindowDimensions();

  const desktop = width >= 1024;

  const stats = [
    {
      value: destinations.length,
      label: 'Điểm đến',
      icon: 'map-outline',
    },
    {
      value: favoriteCount,
      label: 'Đã lưu',
      icon: 'heart-outline',
    },
    {
      value: categories.length - 1,
      label: 'Danh mục',
      icon: 'compass-outline',
    },
  ];

  const information = [
    {
      icon: 'person-outline',
      label: 'Họ và tên',
      value: STUDENT.name,
    },
    {
      icon: 'school-outline',
      label: 'Mã sinh viên',
      value: STUDENT.studentId,
    },
    {
      icon: 'code-slash-outline',
      label: 'Dự án',
      value: STUDENT.appName,
    },
    {
      icon: 'layers-outline',
      label: 'Bài thực hành',
      value: 'Bài 02 - Bt08',
    },
    {
      icon: 'logo-github',
      label: 'GitHub',
      value: 'lengockhoi-0601',
      url: STUDENT.github,
    },
  ];

  const openLink = async (url) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.warn('Không thể mở liên kết:', error);
    }
  };

  return (
    <View
      style={[
        styles.container,
        desktop && styles.desktopContainer,
      ]}
    >
      <LinearGradient
        colors={
          theme.dark
            ? ['#294337', '#14221C']
            : ['#183D32', '#102B23']
        }
        style={styles.passport}
      >
        <View style={styles.decoration}>
          <Ionicons
            name="compass-outline"
            size={200}
            color="rgba(255,255,255,0.045)"
          />
        </View>

        <View style={styles.passportHeader}>
          <View style={styles.brandRow}>
            <Ionicons
              name="triangle"
              size={23}
              color="#E87936"
            />

            <Text style={styles.brand}>
              {STUDENT.brand}
            </Text>
          </View>

          <Ionicons
            name="compass-outline"
            size={26}
            color="#A8B9A3"
          />
        </View>

        <Text style={styles.passportLabel}>
          EXPLORER PASSPORT
        </Text>

        <View style={styles.avatarWrapper}>
          <LinearGradient
            colors={['#FFAC72', '#D5682D']}
            style={styles.avatar}
          >
            <Text style={styles.avatarText}>
              {STUDENT.avatar}
            </Text>
          </LinearGradient>

          <View style={styles.verified}>
            <Ionicons
              name="checkmark"
              size={14}
              color="#FFFFFF"
            />
          </View>
        </View>

        <Text style={styles.name}>
          {STUDENT.name}
        </Text>

        <Text style={styles.role}>
          {STUDENT.role}
        </Text>

        <View style={styles.memberTag}>
          <Ionicons
            name="shield-checkmark-outline"
            size={15}
            color="#E9B47F"
          />

          <Text style={styles.memberText}>
            EXPLORER MEMBER · 2026
          </Text>
        </View>

        <View style={styles.statsContainer}>
          {stats.map((stat) => (
            <View
              key={stat.label}
              style={styles.statItem}
            >
              <Ionicons
                name={stat.icon}
                size={20}
                color="#A8B9A3"
              />

              <Text style={styles.statValue}>
                {String(stat.value).padStart(2, '0')}
              </Text>

              <Text style={styles.statLabel}>
                {stat.label}
              </Text>
            </View>
          ))}
        </View>

        <Text style={styles.passportFooter}>
          VIETNAM • EXPLORE • EXPERIENCE
        </Text>
      </LinearGradient>

      <View
        style={[
          styles.infoCard,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        <Text
          style={[
            styles.eyebrow,
            { color: theme.accent },
          ]}
        >
          PERSONAL INFORMATION
        </Text>

        <Text
          style={[
            styles.sectionTitle,
            { color: theme.text },
          ]}
        >
          Thông tin nhà thám hiểm
        </Text>

        {information.map((item, index) => (
          <TouchableOpacity
            key={item.label}
            disabled={!item.url}
            onPress={() => openLink(item.url)}
            style={[
              styles.infoRow,
              {
                borderBottomColor: theme.border,
                borderBottomWidth:
                  index === information.length - 1
                    ? 0
                    : 1,
              },
            ]}
          >
            <View
              style={[
                styles.infoIcon,
                { backgroundColor: theme.category },
              ]}
            >
              <Ionicons
                name={item.icon}
                size={22}
                color={theme.primary}
              />
            </View>

            <View style={styles.infoContent}>
              <Text
                style={[
                  styles.infoLabel,
                  { color: theme.muted },
                ]}
              >
                {item.label}
              </Text>

              <Text
                style={[
                  styles.infoValue,
                  { color: theme.text },
                ]}
              >
                {item.value}
              </Text>
            </View>

            {item.url && (
              <Ionicons
                name="open-outline"
                size={17}
                color={theme.muted}
              />
            )}
          </TouchableOpacity>
        ))}

        <View
          style={[
            styles.quote,
            { backgroundColor: theme.category },
          ]}
        >
          <Ionicons
            name="compass-outline"
            size={28}
            color={theme.accent}
          />

          <Text
            style={[
              styles.quoteText,
              { color: theme.primary },
            ]}
          >
            {STUDENT.slogan}
          </Text>
        </View>

        <Text
          style={[
            styles.copyright,
            { color: theme.muted },
          ]}
        >
          Designed & Developed by {STUDENT.name}
          {'\n'}
          {STUDENT.copyright}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 20,
  },
  desktopContainer: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  passport: {
    flex: 1,
    borderRadius: 26,
    padding: 25,
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  decoration: {
    position: 'absolute',
    top: 50,
    right: -65,
  },
  passportHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  brand: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  passportLabel: {
    color: '#A8B9A3',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 3,
    marginTop: 30,
  },
  avatarWrapper: {
    marginTop: 22,
    position: 'relative',
  },
  avatar: {
    width: 94,
    height: 94,
    borderRadius: 47,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '900',
  },
  verified: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#4A9B70',
    borderWidth: 3,
    borderColor: '#183D32',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '900',
    marginTop: 18,
    textAlign: 'center',
  },
  role: {
    color: '#A8B9A3',
    fontSize: 13,
    marginTop: 7,
    textAlign: 'center',
  },
  memberTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#668373',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 30,
    marginTop: 18,
  },
  memberText: {
    color: '#E9B47F',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#52796F',
    paddingTop: 24,
    marginTop: 28,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 7,
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '900',
  },
  statLabel: {
    color: '#A8B9A3',
    fontSize: 11,
  },
  passportFooter: {
    color: '#A8B9A3',
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 30,
    textAlign: 'center',
  },
  infoCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 26,
    padding: 22,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
  sectionTitle: {
    fontSize: 23,
    fontWeight: '900',
    marginTop: 8,
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
  },
  infoIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoContent: {
    flex: 1,
    gap: 5,
  },
  infoLabel: {
    fontSize: 11,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  quote: {
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    gap: 10,
    marginTop: 20,
  },
  quoteText: {
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 22,
  },
  copyright: {
    textAlign: 'center',
    fontSize: 10,
    lineHeight: 18,
    marginTop: 22,
  },
});
