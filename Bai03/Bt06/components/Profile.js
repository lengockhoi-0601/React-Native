import React from 'react';

import {
  View,
  Text,
  Switch,
  StyleSheet,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import {
  STUDENT,
  CATEGORIES,
} from '../constants/theme';

const serif = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  web: 'Georgia',
});

export default function Profile({
  notes = [],
  colors,
  darkMode,
  onToggleTheme,
}) {
  const importantCount = notes.filter(
    (note) => note.important
  ).length;

  const usedCategories = new Set(
    notes.map((note) => note.category)
  ).size;

  const apis = [
    {
      name: 'AsyncStorage',
      icon: 'save-outline',
      description: 'Lưu trữ dữ liệu cục bộ',
    },
    {
      name: 'AppState',
      icon: 'phone-portrait-outline',
      description: 'Tự động lưu bản nháp',
    },
    {
      name: 'Clipboard',
      icon: 'clipboard-outline',
      description: 'Sao chép và dán nội dung',
    },
    {
      name: 'Keyboard',
      icon: 'keypad-outline',
      description: 'Điều khiển bàn phím',
    },
    {
      name: 'PanResponder',
      icon: 'hand-left-outline',
      description: 'Xử lý thao tác vuốt',
    },
    {
      name: 'Alert',
      icon: 'notifications-outline',
      description: 'Xác nhận thao tác xóa',
    },
    {
      name: 'Animated',
      icon: 'sparkles-outline',
      description: 'Hiệu ứng chuyển động',
    },
  ];

  const features = [
    'Smart Sorting',
    'Auto Restore',
    'Undo Delete',
    'Toast Notification',
    'Smart Timestamp',
    'Smooth Animation',
    'Dark Mode',
    'Offline Storage',
  ];

  const surface = {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  };

  const SectionTitle = ({ title, subtitle }) => (
    <>
      <Text
        style={[
          styles.sectionTitle,
          { color: colors.text },
        ]}
      >
        {title}
      </Text>

      <Text
        style={[
          styles.eyebrow,
          {
            color: colors.secondary,
            marginTop: 7,
            marginBottom: 18,
          },
        ]}
      >
        {subtitle}
      </Text>
    </>
  );

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.eyebrow,
          { color: colors.secondary },
        ]}
      >
        THE AUTHOR / VOL. 02
      </Text>

      <Text
        style={[
          styles.heading,
          { color: colors.text },
        ]}
      >
        Behind the notes.
      </Text>

      <Text
        style={[
          styles.intro,
          { color: colors.secondary },
        ]}
      >
        Người đứng sau những trang ghi chú.
      </Text>

      <View
        style={[
          styles.divider,
          { backgroundColor: colors.border },
        ]}
      />

      <View style={styles.profileCard}>
        <Text style={styles.profileLabel}>
          PERSONAL IDENTITY
        </Text>

        <View style={styles.avatar}>
          <Text style={styles.initials}>LK</Text>
        </View>

        <Text style={styles.name}>
          {STUDENT.name}
        </Text>

        <Text style={styles.studentId}>
          {STUDENT.id}
        </Text>

        <Text style={styles.description}>
          INFORMATION TECHNOLOGY STUDENT
        </Text>

        <View style={styles.profileLine}/>

        <Text style={styles.quote}>
          Creating things with purpose.
        </Text>

        <View style={styles.roleBadge}>
          <Ionicons
            name="code-slash-outline"
            size={17}
            color="#F5D77E"
          />

          <Text style={styles.roleText}>
            DESIGNER & DEVELOPER
          </Text>
        </View>
      </View>

      <View style={styles.statistics}>
        {[
          {
            icon: 'book-outline',
            value: notes.length,
            label: 'Ghi chú',
            background: '#F5D77E',
          },
          {
            icon: 'star-outline',
            value: importantCount,
            label: 'Quan trọng',
            background: '#E0E7EF',
          },
          {
            icon: 'folder-outline',
            value: usedCategories,
            label: 'Danh mục',
            background: '#E2E8D9',
          },
        ].map((item) => (
          <View
            key={item.label}
            style={[
              styles.statCard,
              { backgroundColor: item.background },
            ]}
          >
            <Ionicons
              name={item.icon}
              size={23}
              color="#17283E"
            />

            <Text style={styles.statNumber}>
              {String(item.value).padStart(2, '0')}
            </Text>

            <Text style={styles.statLabel}>
              {item.label}
            </Text>
          </View>
        ))}
      </View>

      <View style={[styles.section, surface]}>
        <SectionTitle
          title="Your collection."
          subtitle="THỐNG KÊ DANH MỤC"
        />

        {CATEGORIES.map((item) => {
          const count = notes.filter(
            (note) => note.category === item.name
          ).length;

          const percent = notes.length
            ? Math.round(count / notes.length * 100)
            : 0;

          return (
            <View
              key={item.name}
              style={styles.categoryRow}
            >
              <View style={styles.categoryTop}>
                <Ionicons
                  name={item.icon}
                  size={19}
                  color={colors.text}
                />

                <Text
                  style={{
                    flex: 1,
                    color: colors.text,
                    fontWeight: '600',
                    fontSize: 13,
                  }}
                >
                  {item.name}
                </Text>

                <Text
                  style={{
                    color: colors.secondary,
                    fontSize: 12,
                  }}
                >
                  {count} ghi chú
                </Text>
              </View>

              <View
                style={[
                  styles.progress,
                  { backgroundColor: colors.surfaceAlt },
                ]}
              >
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${percent}%`,
                      backgroundColor: item.color,
                    },
                  ]}
                />
              </View>
            </View>
          );
        })}
      </View>

      <View style={[styles.section, surface]}>
        <SectionTitle
          title="Preferences."
          subtitle="CÀI ĐẶT CÁ NHÂN"
        />

        <View style={styles.settingRow}>
          <View
            style={[
              styles.settingIcon,
              { backgroundColor: colors.surfaceAlt },
            ]}
          >
            <Ionicons
              name={
                darkMode
                  ? 'moon-outline'
                  : 'sunny-outline'
              }
              size={22}
              color={colors.text}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text
              style={[
                styles.settingTitle,
                { color: colors.text },
              ]}
            >
              Chế độ tối
            </Text>

            <Text
              style={[
                styles.settingDescription,
                { color: colors.secondary },
              ]}
            >
              {darkMode
                ? 'Midnight Edition'
                : 'Ivory Paper Edition'}
            </Text>
          </View>

          <Switch
            value={darkMode}
            onValueChange={onToggleTheme}
            trackColor={{
              false: '#D7D7D0',
              true: '#F5D77E',
            }}
            thumbColor={
              darkMode ? '#17283E' : '#FFFFFF'
            }
          />
        </View>

        <View
          style={[
            styles.separator,
            { backgroundColor: colors.border },
          ]}
        />

        <View style={styles.settingRow}>
          <View
            style={[
              styles.settingIcon,
              { backgroundColor: colors.surfaceAlt },
            ]}
          >
            <Ionicons
              name="shield-checkmark-outline"
              size={22}
              color={colors.success}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text
              style={[
                styles.settingTitle,
                { color: colors.text },
              ]}
            >
              Lưu trữ Offline
            </Text>

            <Text
              style={[
                styles.settingDescription,
                { color: colors.secondary },
              ]}
            >
              Dữ liệu lưu trên thiết bị
            </Text>
          </View>

          <Text
            style={{
              color: colors.success,
              fontSize: 10,
              fontWeight: '700',
            }}
          >
            LOCAL
          </Text>
        </View>
      </View>

      <View style={styles.updateCard}>
        <View style={styles.updateTop}>
          <Ionicons
            name="sparkles-outline"
            size={25}
            color="#F5D77E"
          />

          <Text style={styles.versionBadge}>
            VERSION 2.0
          </Text>
        </View>

        <Text style={styles.updateTitle}>
          Final Polish.
        </Text>

        <Text style={styles.updateDescription}>
          Trải nghiệm ghi chú được hoàn thiện
          với những tính năng thông minh.
        </Text>

        <View style={styles.features}>
          {features.map((feature) => (
            <View
              key={feature}
              style={styles.feature}
            >
              <Ionicons
                name="checkmark"
                size={13}
                color="#F5D77E"
              />

              <Text style={styles.featureText}>
                {feature}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={[styles.section, surface]}>
        <SectionTitle
          title="The Technology."
          subtitle="REACT NATIVE APIs"
        />

        {apis.map((api, index) => (
          <View key={api.name}>
            <View style={styles.settingRow}>
              <View
                style={[
                  styles.settingIcon,
                  { backgroundColor: colors.surfaceAlt },
                ]}
              >
                <Ionicons
                  name={api.icon}
                  size={21}
                  color={colors.text}
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text
                  style={[
                    styles.settingTitle,
                    { color: colors.text },
                  ]}
                >
                  {api.name}
                </Text>

                <Text
                  style={[
                    styles.settingDescription,
                    { color: colors.secondary },
                  ]}
                >
                  {api.description}
                </Text>
              </View>

              <Ionicons
                name="checkmark-circle-outline"
                size={19}
                color={colors.success}
              />
            </View>

            {index < apis.length - 1 && (
              <View
                style={[
                  styles.separator,
                  { backgroundColor: colors.border },
                ]}
              />
            )}
          </View>
        ))}
      </View>

      <View style={[styles.section, surface]}>
        <SectionTitle
          title="About this edition."
          subtitle="APPLICATION INFORMATION"
        />

        <Text
          style={[
            styles.appName,
            { color: colors.text },
          ]}
        >
          Khoi Notes.
        </Text>

        {[
          ['Tên ứng dụng', 'OfflineNoteApp'],
          ['Phiên bản', STUDENT.version || '2.0.0'],
          ['Giao diện', 'Modern Editorial'],
          ['Bài thực hành', 'Bai03 / Bt06'],
          ['Nền tảng', 'React Native · Expo'],
          ['Tác giả', STUDENT.name],
        ].map(([label, value]) => (
          <View
            key={label}
            style={[
              styles.aboutRow,
              { borderBottomColor: colors.border },
            ]}
          >
            <Text
              style={{
                color: colors.secondary,
                fontSize: 12,
              }}
            >
              {label}
            </Text>

            <Text
              style={{
                color: colors.text,
                fontSize: 12,
                fontWeight: '600',
              }}
            >
              {value}
            </Text>
          </View>
        ))}
      </View>

      <Text
        style={[
          styles.signature,
          { color: colors.text },
        ]}
      >
        Lê Ngọc Khôi.
      </Text>

      <Text
        style={[
          styles.copyright,
          { color: colors.secondary },
        ]}
      >
        © {new Date().getFullYear()} KHOI NOTES
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 10,
  },

  eyebrow: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.7,
  },

  heading: {
    fontFamily: serif,
    fontSize: 35,
    fontWeight: 'bold',
    letterSpacing: -1.2,
    marginTop: 13,
  },

  intro: {
    fontSize: 13,
    marginTop: 8,
    lineHeight: 21,
  },

  divider: {
    height: 1,
    marginVertical: 23,
  },

  profileCard: {
    backgroundColor: '#17283E',
    borderRadius: 16,
    padding: 27,
    alignItems: 'center',
  },

  profileLabel: {
    color: '#F5D77E',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 23,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#F5D77E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 19,
  },

  initials: {
    fontFamily: serif,
    color: '#17283E',
    fontSize: 38,
    fontWeight: 'bold',
  },

  name: {
    fontFamily: serif,
    fontSize: 29,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  studentId: {
    color: '#F5D77E',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 8,
  },

  description: {
    color: '#C3CDDA',
    fontSize: 9,
    letterSpacing: 1,
    marginTop: 13,
    textAlign: 'center',
  },

  profileLine: {
    width: 45,
    height: 2,
    backgroundColor: '#F5D77E',
    marginVertical: 23,
  },

  quote: {
    color: '#FFFFFF',
    fontFamily: serif,
    fontSize: 18,
    fontStyle: 'italic',
    textAlign: 'center',
  },

  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF12',
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 9,
    marginTop: 18,
  },

  roleText: {
    color: '#F5D77E',
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 1,
  },

  statistics: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 15,
  },

  statCard: {
    flex: 1,
    padding: 14,
    borderRadius: 13,
  },

  statNumber: {
    color: '#17283E',
    fontFamily: serif,
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 10,
  },

  statLabel: {
    color: '#17283E',
    fontSize: 10,
    marginTop: 4,
  },

  section: {
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    marginTop: 17,
  },

  sectionTitle: {
    fontFamily: serif,
    fontSize: 25,
    fontWeight: 'bold',
  },

  categoryRow: {
    marginBottom: 17,
  },

  categoryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },

  progress: {
    height: 7,
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    borderRadius: 10,
  },

  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    paddingVertical: 12,
  },

  settingIcon: {
    width: 41,
    height: 41,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  settingTitle: {
    fontSize: 13,
    fontWeight: '700',
  },

  settingDescription: {
    fontSize: 11,
    marginTop: 5,
  },

  separator: {
    height: 1,
    marginVertical: 5,
  },

  updateCard: {
    backgroundColor: '#17283E',
    borderRadius: 15,
    padding: 23,
    marginTop: 17,
  },

  updateTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  versionBadge: {
    backgroundColor: '#F5D77E',
    color: '#17283E',
    fontSize: 9,
    fontWeight: '800',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },

  updateTitle: {
    fontFamily: serif,
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 20,
  },

  updateDescription: {
    color: '#C3CDDA',
    fontSize: 12,
    lineHeight: 21,
    marginTop: 9,
  },

  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 20,
  },

  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 7,
    backgroundColor: '#FFFFFF12',
  },

  featureText: {
    color: '#FFFFFF',
    fontSize: 10,
  },

  appName: {
    fontFamily: serif,
    fontSize: 27,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },

  signature: {
    fontFamily: serif,
    fontSize: 28,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 30,
  },

  copyright: {
    fontSize: 9,
    letterSpacing: 1.5,
    textAlign: 'center',
    marginTop: 12,
  },
});