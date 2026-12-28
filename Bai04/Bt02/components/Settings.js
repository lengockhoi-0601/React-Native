import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Switch,
  ActivityIndicator,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import PaperColorPicker from './PaperColorPicker';

import {
  DEFAULT_SETTINGS,
} from '../services/settingsStorage';

import {
  getPaperStyle,
} from '../constants/paperColors';

import {
  SORT_OPTIONS,
  formatDateTime,
} from '../utils/helpers';

// KHOI NOTEBOOK - SIGNATURE EDITION
// Component: Personal Settings

const font = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  web: 'Arial, sans-serif',
  default: 'sans-serif',
});

export default function Settings({
  theme,
  settings = DEFAULT_SETTINGS,
  draft = null,
  onChange,
  onReset,
  onOpenTrash,
  onClearDraft,
  onResumeDraft,
  trashCount = 0,
}) {
  const config = {
    ...DEFAULT_SETTINGS,
    ...settings,
  };

  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [confirmReset, setConfirmReset] =
    useState(false);

  const [confirmDraft, setConfirmDraft] =
    useState(false);

  const paper = getPaperStyle(
    config.paperColor,
    config.darkMode
  );

  async function run(action, success = '') {
    if (!action || busy) return;

    setBusy(true);
    setMessage('');

    try {
      await action();
      setMessage(success);
    } catch (error) {
      setMessage(
        error?.message || 'Không thể lưu cài đặt.'
      );
    } finally {
      setBusy(false);
    }
  }

  function change(key, value) {
    if (!onChange) return;

    run(() => onChange({
      ...config,
      [key]: value,
    }));
  }

  function section(title, english) {
    return (
      <View style={styles.sectionHeader}>
        <Text
          style={[
            styles.sectionTitle,
            { color: theme.text },
          ]}
        >
          {title}
        </Text>

        <Text
          style={[
            styles.eyebrow,
            { color: theme.textSecondary },
          ]}
        >
          {english}
        </Text>
      </View>
    );
  }

  function toggle(icon, title, subtitle, key) {
    return (
      <View
        style={[
          styles.settingRow,
          { borderBottomColor: theme.border },
        ]}
      >
        <Ionicons
          name={icon}
          size={22}
          color={theme.primary}
        />

        <View style={styles.settingInfo}>
          <Text
            style={[
              styles.settingTitle,
              { color: theme.text },
            ]}
          >
            {title}
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: theme.textSecondary },
            ]}
          >
            {subtitle}
          </Text>
        </View>

        <Switch
          value={!!config[key]}
          disabled={busy || !onChange}
          onValueChange={(value) =>
            change(key, value)
          }
          trackColor={{
            false: theme.border,
            true: theme.primary,
          }}
          thumbColor="#FFFFFF"
        />
      </View>
    );
  }

  function actionRow(
    icon,
    title,
    subtitle,
    action,
    danger = false
  ) {
    return (
      <TouchableOpacity
        disabled={!action || busy}
        activeOpacity={0.75}
        onPress={action}
        style={[
          styles.settingRow,
          { borderBottomColor: theme.border },
        ]}
      >
        <Ionicons
          name={icon}
          size={22}
          color={
            danger ? theme.danger : theme.primary
          }
        />

        <View style={styles.settingInfo}>
          <Text
            style={[
              styles.settingTitle,
              {
                color: danger
                  ? theme.danger
                  : theme.text,
              },
            ]}
          >
            {title}
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: theme.textSecondary },
            ]}
          >
            {subtitle}
          </Text>
        </View>

        <Ionicons
          name="chevron-forward-outline"
          size={18}
          color={theme.textSecondary}
        />
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>

      {/* HEADER */}

      <Text
        style={[
          styles.eyebrow,
          { color: theme.textSecondary },
        ]}
      >
        PERSONAL PREFERENCES / VOL. 02
      </Text>

      <Text
        style={[
          styles.heading,
          { color: theme.text },
        ]}
      >
        Cài đặt sổ tay
      </Text>

      <Text
        style={[
          styles.description,
          { color: theme.textSecondary },
        ]}
      >
        Một cuốn sổ mang phong cách của riêng bạn.
      </Text>

      {/* PERSONAL PROFILE */}

      <View
        style={[
          styles.profile,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        <View
          style={[
            styles.avatar,
            { backgroundColor: theme.primary },
          ]}
        >
          <Text style={styles.avatarText}>K.</Text>
        </View>

        <View style={styles.settingInfo}>
          <Text
            style={[
              styles.profileName,
              { color: theme.text },
            ]}
          >
            Lê Ngọc Khôi
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: theme.textSecondary },
            ]}
          >
            MSSV: CDCNTT18B16
          </Text>

          <Text
            style={[
              styles.creator,
              { color: theme.primary },
            ]}
          >
            Creator of Khoi Notebook
          </Text>
        </View>

        <Ionicons
          name="ribbon-outline"
          size={26}
          color={theme.primary}
        />
      </View>

      {/* APPEARANCE */}

      {section('Giao diện', 'APPEARANCE')}

      <View
        style={[
          styles.panel,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        {toggle(
          'moon-outline',
          'Chế độ tối',
          'Dark Paper Mode',
          'darkMode'
        )}

        {toggle(
          'reorder-four-outline',
          'Đường kẻ giấy',
          'Hiển thị các dòng kẻ trên trang viết',
          'showLines'
        )}

        <Text
          style={[
            styles.settingTitle,
            {
              color: theme.text,
              marginTop: 15,
            },
          ]}
        >
          Kích thước chữ
        </Text>

        <View style={styles.options}>
          {[14, 16, 18, 20].map((size) => {
            const active = config.fontSize === size;

            return (
              <TouchableOpacity
                key={size}
                disabled={busy}
                onPress={() => change('fontSize', size)}
                style={[
                  styles.fontOption,
                  {
                    backgroundColor: active
                      ? theme.primary
                      : theme.surfaceSecondary,

                    borderColor: active
                      ? theme.primary
                      : theme.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.optionText,
                    {
                      color: active
                        ? '#FFFFFF'
                        : theme.text,
                    },
                  ]}
                >
                  {size}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* LIVE PREVIEW */}

        <View
          style={[
            styles.preview,
            {
              backgroundColor: paper.backgroundColor,
              borderColor: paper.lineColor,
            },
          ]}
        >
          <Text
            style={[
              styles.eyebrow,
              {
                color: config.darkMode
                  ? '#B8BDC4'
                  : '#827C70',
              },
            ]}
          >
            LIVE PREVIEW
          </Text>

          <Text
            style={[
              styles.previewText,
              {
                color: config.darkMode
                  ? '#F1F1F1'
                  : '#283B50',

                fontSize: config.fontSize,

                lineHeight: config.fontSize + 12,
              },
            ]}
          >
            Mỗi trang giấy là một câu chuyện
            của riêng tôi.
          </Text>

          {config.showLines &&
            [0, 1, 2].map((item) => (
              <View
                key={item}
                style={{
                  height: config.fontSize + 12,
                  borderBottomWidth: 1,
                  borderBottomColor: paper.lineColor,
                }}
              />
            ))}
        </View>

        <PaperColorPicker
          theme={theme}
          value={config.paperColor}
          darkMode={config.darkMode}
          onChange={(value) =>
            change('paperColor', value)
          }
        />
      </View>

      {/* WRITING PREFERENCES */}

      {section('Trang viết', 'WRITING PREFERENCES')}

      <View
        style={[
          styles.panel,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        {toggle(
          'save-outline',
          'Tự động lưu bản nháp',
          'Lưu nội dung đang viết',
          'autoSaveDraft'
        )}

        <Text
          style={[
            styles.settingTitle,
            {
              color: theme.text,
              marginVertical: 14,
            },
          ]}
        >
          Sắp xếp mặc định
        </Text>

        {SORT_OPTIONS.map((item) => {
          const active = config.sortBy === item.id;

          return (
            <TouchableOpacity
              key={item.id}
              disabled={busy}
              onPress={() => change('sortBy', item.id)}
              style={[
                styles.sortOption,
                {
                  backgroundColor: active
                    ? theme.primarySoft
                    : 'transparent',
                },
              ]}
            >
              <Ionicons
                name={item.icon}
                size={18}
                color={theme.primary}
              />

              <Text
                style={[
                  styles.sortText,
                  { color: theme.text },
                ]}
              >
                {item.name}
              </Text>

              {active && (
                <Ionicons
                  name="checkmark-circle"
                  size={19}
                  color={theme.primary}
                />
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* DRAFT MANAGEMENT */}

      {section('Bản nháp', 'UNFINISHED PAGES')}

      <View
        style={[
          styles.panel,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        {draft ? (
          <>
            <Text
              style={[
                styles.settingTitle,
                { color: theme.text },
              ]}
            >
              {draft.title || 'Trang viết chưa đặt tên'}
            </Text>

            <Text
              numberOfLines={3}
              style={[
                styles.description,
                { color: theme.textSecondary },
              ]}
            >
              {draft.content || 'Chưa có nội dung.'}
            </Text>

            <Text
              style={[
                styles.subtitle,
                { color: theme.textSecondary },
              ]}
            >
              Lưu lúc: {formatDateTime(draft.updatedAt)}
            </Text>

            {actionRow(
              'create-outline',
              'Tiếp tục viết',
              'Mở lại bản nháp đã lưu',
              onResumeDraft
            )}

            {actionRow(
              'trash-outline',
              'Xóa bản nháp',
              'Loại bỏ nội dung chưa lưu',
              () => setConfirmDraft(true),
              true
            )}

            {confirmDraft && (
              <View style={styles.confirmRow}>
                <Text
                  style={[
                    styles.description,
                    { color: theme.danger },
                  ]}
                >
                  Bạn có chắc muốn xóa bản nháp?
                </Text>

                <TouchableOpacity
                  onPress={() => setConfirmDraft(false)}
                >
                  <Text style={{ color: theme.text }}>
                    Hủy
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    setConfirmDraft(false);
                    run(
                      onClearDraft,
                      'Đã xóa bản nháp.'
                    );
                  }}
                >
                  <Text style={{ color: theme.danger }}>
                    Xác nhận
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        ) : (
          <Text
            style={[
              styles.description,
              { color: theme.textSecondary },
            ]}
          >
            Hiện chưa có bản nháp nào.
          </Text>
        )}
      </View>

      {/* STORAGE AND TRASH */}

      {section('Quản lý sổ tay', 'NOTEBOOK MANAGEMENT')}

      <View
        style={[
          styles.panel,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        {actionRow(
          'trash-outline',
          'Thùng rác',
          `${trashCount} ghi chú đã xóa`,
          onOpenTrash
        )}

        {actionRow(
          'refresh-outline',
          'Khôi phục cài đặt mặc định',
          'Không ảnh hưởng đến ghi chú',
          () => setConfirmReset(true),
          true
        )}

        {confirmReset && (
          <View style={styles.confirmRow}>
            <Text
              style={[
                styles.description,
                { color: theme.text },
              ]}
            >
              Đặt lại toàn bộ tùy chỉnh?
            </Text>

            <TouchableOpacity
              onPress={() => setConfirmReset(false)}
            >
              <Text style={{ color: theme.text }}>
                Hủy
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setConfirmReset(false);

                run(
                  onReset ||
                    (() => onChange?.(DEFAULT_SETTINGS)),
                  'Đã khôi phục cài đặt mặc định.'
                );
              }}
            >
              <Text style={{ color: theme.danger }}>
                Đặt lại
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {busy && (
        <ActivityIndicator
          color={theme.primary}
          style={{ marginVertical: 12 }}
        />
      )}

      {!!message && (
        <Text
          style={[
            styles.description,
            { color: theme.text },
          ]}
        >
          {message}
        </Text>
      )}

      {/* ABOUT APPLICATION */}

      {section('Về ứng dụng', 'ABOUT NOTEBOOK')}

      <View
        style={[
          styles.about,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        <Ionicons
          name="book-outline"
          size={43}
          color={theme.primary}
        />

        <Text
          style={[
            styles.aboutTitle,
            { color: theme.text },
          ]}
        >
          Khoi Notebook
        </Text>

        <Text
          style={[
            styles.creator,
            { color: theme.primary },
          ]}
        >
          Signature Edition
        </Text>

        <Text
          style={[
            styles.description,
            { color: theme.textSecondary },
          ]}
        >
          Version 2.0.0
        </Text>

        <Text
          style={[
            styles.description,
            { color: theme.textSecondary },
          ]}
        >
          React Native · Expo · JSON Storage
        </Text>

        <Text
          style={[
            styles.signature,
            { color: theme.textSecondary },
          ]}
        >
          Designed and developed by Lê Ngọc Khôi.
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: 12,
  },

  eyebrow: {
    fontFamily: font,
    fontSize: 9,
    lineHeight: 17,
    letterSpacing: 1.1,
  },

  heading: {
    fontFamily: font,
    fontSize: 27,
    lineHeight: 40,
    fontWeight: '700',
  },

  description: {
    fontFamily: font,
    fontSize: 12,
    lineHeight: 22,
  },

  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    padding: 15,
    gap: 13,
    marginTop: 20,
  },

  avatar: {
    width: 59,
    height: 59,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    fontFamily: font,
    fontSize: 31,
    color: '#FFFFFF',
    fontWeight: '700',
  },

  profileName: {
    fontFamily: font,
    fontSize: 18,
    lineHeight: 29,
    fontWeight: '700',
  },

  creator: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 20,
    fontWeight: '600',
  },

  sectionHeader: {
    marginTop: 25,
    marginBottom: 10,
  },

  sectionTitle: {
    fontFamily: font,
    fontSize: 18,
    lineHeight: 29,
    fontWeight: '700',
  },

  panel: {
    borderWidth: 1,
    borderRadius: 7,
    padding: 13,
  },

  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    paddingVertical: 14,
    gap: 11,
  },

  settingInfo: {
    flex: 1,
  },

  settingTitle: {
    fontFamily: font,
    fontSize: 13,
    lineHeight: 23,
    fontWeight: '700',
  },

  subtitle: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 19,
  },

  options: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: 12,
  },

  fontOption: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 5,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },

  optionText: {
    fontFamily: font,
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '600',
  },

  preview: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 13,
  },

  previewText: {
    fontFamily: font,
    marginTop: 7,
  },

  sortOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 11,
    borderRadius: 5,
    gap: 9,
  },

  sortText: {
    flex: 1,
    fontFamily: font,
    fontSize: 13,
    lineHeight: 21,
  },

  confirmRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
  },

  about: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 25,
    alignItems: 'center',
    gap: 5,
  },

  aboutTitle: {
    fontFamily: font,
    fontSize: 23,
    lineHeight: 35,
    fontWeight: '700',
    marginTop: 8,
  },

  signature: {
    fontFamily: font,
    fontSize: 10,
    lineHeight: 19,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 12,
  },
});