// =============================================
// SETTINGS APP V2.0 - NHA TRANG EDITION
// Sinh viên: Lê Ngọc Khôi
// MSSV: CDCNTT18B16
// Bài 04 - Bài tập 01
// React Native - AsyncStorage
// =============================================

import React, {
  useState,
  useEffect,
  useRef,
} from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Switch,
  Modal,
  StatusBar,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  AppState,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import { Ionicons } from '@expo/vector-icons';

import ProfileCard from './components/ProfileCard';
import SettingRow from './components/SettingRow';
import SettingSection from './components/SettingSection';
import ResetModal from './components/ResetModal';

import {
  lightTheme,
  darkTheme,
} from './constants/theme';

import {
  DEFAULT_SETTINGS,
  FONT_SCALES,
  TRANSLATIONS,
} from './constants/settings';

import {
  saveSettings,
  loadSettings,
  resetSettings,
  isValidName,
  isValidEmail,
  formatDateTime,
} from './utils/storage';

function SettingsScreen() {
  // =========================================
  // 1. QUẢN LÝ TRẠNG THÁI
  // =========================================

  const [settings, setSettings] = useState({
    ...DEFAULT_SETTINGS,
  });

  const [loading, setLoading] = useState(true);

  const [loadError, setLoadError] = useState(false);

  const [status, setStatus] = useState('new');

  const [languageModal, setLanguageModal] =
    useState(false);

  const [resetModal, setResetModal] =
    useState(false);

  const [resetting, setResetting] =
    useState(false);

  const [toast, setToast] = useState('');

  const latest = useRef({ ...DEFAULT_SETTINGS });

  const saveTimer = useRef(null);

  const toastTimer = useRef(null);

  const version = useRef(0);

  const pending = useRef(false);

  const theme = settings.dark
    ? darkTheme
    : lightTheme;

  const scale = FONT_SCALES[settings.size];

  const t = settings.english
    ? TRANSLATIONS.en
    : TRANSLATIONS.vi;

  const validName = isValidName(settings.name);

  const validEmail = isValidEmail(settings.email);

  // =========================================
  // 2. ĐỌC DỮ LIỆU
  // =========================================

  const initialize = async () => {
    setLoading(true);
    setLoadError(false);

    try {
      const data = await loadSettings();

      latest.current = data;

      setSettings(data);

      setStatus(
        data.updatedAt ? 'saved' : 'new'
      );
    } catch (error) {
      console.log('Load error:', error);

      setLoadError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    initialize();

    const subscription = AppState.addEventListener(
      'change',
      (state) => {
        if (state !== 'active') {
          flushSave();
        }
      }
    );

    return () => {
      subscription.remove();

      clearTimeout(saveTimer.current);
      clearTimeout(toastTimer.current);

      if (pending.current) {
        const data = latest.current;

        if (
          isValidName(data.name) &&
          isValidEmail(data.email)
        ) {
          saveSettings(data).catch(console.log);
        }
      }
    };
  }, []);

  // =========================================
  // 3. LƯU DỮ LIỆU
  // =========================================

  const persist = async (data, id) => {
    pending.current = false;

    setStatus('saving');

    try {
      const savedData = await saveSettings(data);

      if (id === version.current) {
        latest.current = savedData;

        setSettings(savedData);

        setStatus('saved');
      }
    } catch (error) {
      console.log('Save error:', error);

      if (id === version.current) {
        setStatus('error');
      }
    }
  };

  // Lưu ngay khi rời ô nhập.
  const flushSave = () => {
    if (!pending.current) return;

    clearTimeout(saveTimer.current);

    const data = latest.current;

    if (
      isValidName(data.name) &&
      isValidEmail(data.email)
    ) {
      persist(data, version.current);
    }
  };

  // =========================================
  // 4. CẬP NHẬT CẤU HÌNH
  // =========================================

  const updateSetting = (key, value) => {
    if (resetting || loading || loadError) {
      return;
    }

    clearTimeout(saveTimer.current);

    const updated = {
      ...latest.current,
      [key]: value,
    };

    latest.current = updated;

    setSettings(updated);

    const id = ++version.current;

    if (
      !isValidName(updated.name) ||
      !isValidEmail(updated.email)
    ) {
      pending.current = false;

      setStatus('invalid');

      return;
    }

    setStatus('saving');

    pending.current = true;

    // Chờ 450ms khi nhập văn bản để hạn chế
    // ghi dữ liệu liên tục vào AsyncStorage.
    if (key === 'name' || key === 'email') {
      saveTimer.current = setTimeout(() => {
        persist(updated, id);
      }, 450);
    } else {
      persist(updated, id);
    }
  };

  // =========================================
  // 5. THÔNG BÁO THÀNH CÔNG
  // =========================================

  const showToast = (message) => {
    clearTimeout(toastTimer.current);

    setToast(message);

    toastTimer.current = setTimeout(() => {
      setToast('');
    }, 2500);
  };

  // =========================================
  // 6. KHÔI PHỤC MẶC ĐỊNH
  // =========================================

  const handleReset = async () => {
    if (resetting) return;

    clearTimeout(saveTimer.current);

    pending.current = false;

    version.current += 1;

    setResetting(true);

    setStatus('saving');

    try {
      const defaults = await resetSettings();

      latest.current = defaults;

      setSettings(defaults);

      setLoadError(false);

      setStatus('saved');

      showToast(
        TRANSLATIONS.vi.resetSuccess
      );
    } catch (error) {
      console.log('Reset error:', error);

      setStatus('error');

      showToast(t.saveError);
    } finally {
      setResetting(false);

      setResetModal(false);
    }
  };

  // =========================================
  // 7. THÀNH PHẦN DÙNG CHUNG
  // =========================================

  const divider = (
    <View
      style={[
        styles.divider,
        { backgroundColor: theme.border },
      ]}
    />
  );

  const renderSwitch = (key, color, label) => (
    <Switch
      value={settings[key]}
      onValueChange={(value) =>
        updateSetting(key, value)
      }
      trackColor={{
        false: theme.switchOff,
        true: color,
      }}
      thumbColor="#FFFFFF"
      ios_backgroundColor={theme.switchOff}
      accessibilityLabel={label}
      disabled={resetting}
    />
  );

  const statusText = {
    saved: t.saved,
    saving: t.saving,
    error: t.saveError,
    invalid: t.invalid,
    new: t.autoSave,
  };

  const hasError =
    status === 'error' ||
    status === 'invalid';

  // =========================================
  // 8. MÀN HÌNH LOADING
  // =========================================

  if (loading) {
    return (
      <View
        style={[
          styles.center,
          { backgroundColor: theme.background },
        ]}
      >
        <ActivityIndicator
          size="large"
          color={theme.primary}
        />

        <Text
          style={{
            marginTop: 14,
            color: theme.secondary,
          }}
        >
          {t.loading}
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >
      <StatusBar
        barStyle={
          settings.dark
            ? 'light-content'
            : 'dark-content'
        }
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }
      >
        {loadError ? (
          <View style={styles.center}>
            <Ionicons
              name="warning-outline"
              size={42}
              color={theme.danger}
            />

            <Text
              style={{
                color: theme.text,
                marginVertical: 15,
              }}
            >
              Không thể đọc dữ liệu đã lưu
            </Text>

            <Pressable onPress={initialize}>
              <Text style={{ color: theme.primary }}>
                {t.retry}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setResetModal(true)}
              style={{ marginTop: 20 }}
            >
              <Text style={{ color: theme.danger }}>
                {t.reset}
              </Text>
            </Pressable>
          </View>
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scroll}
          >
            <View style={styles.wrapper}>

              {/* TIÊU ĐỀ */}

              <View style={styles.header}>
                <Text
                  style={[
                    styles.title,
                    {
                      color: theme.text,
                      fontSize: 34 * scale,
                    },
                  ]}
                >
                  {t.title}
                </Text>

                <Pressable
                  disabled={
                    status !== 'error' ||
                    !validName ||
                    !validEmail
                  }
                  onPress={() =>
                    persist(
                      latest.current,
                      ++version.current
                    )
                  }
                  style={[
                    styles.badge,
                    {
                      backgroundColor: hasError
                        ? theme.dangerBg
                        : theme.successBg,
                    },
                  ]}
                >
                  {status === 'saving' ? (
                    <ActivityIndicator
                      size="small"
                      color={theme.success}
                    />
                  ) : (
                    <Ionicons
                      name={
                        hasError
                          ? 'alert-circle-outline'
                          : 'checkmark-circle-outline'
                      }
                      size={17}
                      color={
                        hasError
                          ? theme.danger
                          : theme.success
                      }
                    />
                  )}

                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '600',
                      color: hasError
                        ? theme.danger
                        : theme.success,
                    }}
                  >
                    {statusText[status]}
                  </Text>
                </Pressable>
              </View>

              {/* HỒ SƠ */}

              <ProfileCard
                settings={settings}
                theme={theme}
                scale={scale}
                t={t}
              />

              {/* THÔNG TIN CÁ NHÂN */}

              <SettingSection
                title={t.personal}
                theme={theme}
                scale={scale}
              >
                {['name', 'email'].map(
                  (key, index) => {
                    const isName = key === 'name';

                    const valid = isName
                      ? validName
                      : validEmail;

                    return (
                      <View key={key}>
                        {index === 1 && divider}

                        <View style={styles.inputRow}>
                          <Ionicons
                            name={
                              isName
                                ? 'person-outline'
                                : 'mail-outline'
                            }
                            size={22}
                            color={
                              valid
                                ? theme.secondary
                                : theme.danger
                            }
                          />

                          <View style={{ flex: 1 }}>
                            <Text
                              style={{
                                color: theme.secondary,
                                fontSize: 12 * scale,
                              }}
                            >
                              {isName
                                ? t.name
                                : t.email}
                            </Text>

                            <TextInput
                              value={settings[key]}
                              onChangeText={(value) =>
                                updateSetting(key, value)
                              }
                              onBlur={flushSave}
                              placeholder={
                                isName
                                  ? t.name
                                  : t.email
                              }
                              placeholderTextColor={
                                theme.secondary
                              }
                              keyboardType={
                                isName
                                  ? 'default'
                                  : 'email-address'
                              }
                              autoCapitalize={
                                isName
                                  ? 'words'
                                  : 'none'
                              }
                              autoCorrect={false}
                              maxLength={
                                isName ? 60 : 100
                              }
                              editable={!resetting}
                              accessibilityLabel={
                                isName
                                  ? t.name
                                  : t.email
                              }
                              style={[
                                styles.input,
                                {
                                  color: theme.text,
                                  fontSize: 16 * scale,
                                },
                              ]}
                            />

                            {!valid && (
                              <Text
                                style={{
                                  color: theme.danger,
                                  fontSize: 12,
                                  marginTop: 4,
                                }}
                              >
                                {isName
                                  ? t.nameError
                                  : t.emailError}
                              </Text>
                            )}
                          </View>

                          <Ionicons
                            name={
                              valid
                                ? 'pencil-outline'
                                : 'alert-circle-outline'
                            }
                            size={19}
                            color={
                              valid
                                ? theme.secondary
                                : theme.danger
                            }
                          />
                        </View>
                      </View>
                    );
                  }
                )}
              </SettingSection>

              {/* GIAO DIỆN */}

              <SettingSection
                title={t.appearance}
                theme={theme}
                scale={scale}
              >
                <SettingRow
                  icon="moon"
                  color="#8854EA"
                  title={t.darkMode}
                  theme={theme}
                  scale={scale}
                >
                  {renderSwitch(
                    'dark',
                    '#087AFF',
                    t.darkMode
                  )}
                </SettingRow>

                {divider}

                {/* NGÔN NGỮ */}

                <Pressable
                  onPress={() =>
                    setLanguageModal(true)
                  }
                  style={({ pressed }) => ({
                    opacity: pressed ? 0.6 : 1,
                  })}
                >
                  <SettingRow
                    icon="globe-outline"
                    color="#087AFF"
                    title={t.language}
                    theme={theme}
                    scale={scale}
                  >
                    <Text
                      style={{
                        color: theme.secondary,
                        fontSize: 14 * scale,
                      }}
                    >
                      {settings.english
                        ? 'English'
                        : 'Tiếng Việt'}
                    </Text>

                    <Ionicons
                      name="chevron-forward"
                      size={18}
                      color={theme.secondary}
                    />
                  </SettingRow>
                </Pressable>

                {divider}

                {/* CỠ CHỮ */}

                <SettingRow
                  icon="text"
                  color="#F59E0B"
                  title={t.fontSize}
                  theme={theme}
                  scale={scale}
                />

                <View
                  style={[
                    styles.segment,
                    { backgroundColor: theme.input },
                  ]}
                >
                  {t.sizes.map((label, index) => (
                    <Pressable
                      key={label}
                      onPress={() =>
                        updateSetting('size', index)
                      }
                      style={[
                        styles.segmentButton,
                        {
                          backgroundColor:
                            settings.size === index
                              ? '#0866FF'
                              : 'transparent',
                        },
                      ]}
                    >
                      <Text
                        style={{
                          color:
                            settings.size === index
                              ? '#FFFFFF'
                              : theme.text,
                          fontSize: 14 * scale,
                          fontWeight: '600',
                        }}
                      >
                        {label}
                      </Text>
                    </Pressable>
                  ))}
                </View>

                {/* XEM TRƯỚC CỠ CHỮ */}

                <View
                  style={[
                    styles.preview,
                    {
                      backgroundColor:
                        theme.primarySoft,
                    },
                  ]}
                >
                  <View style={styles.previewHeader}>
                    <Ionicons
                      name="eye-outline"
                      size={17}
                      color={theme.primary}
                    />

                    <Text
                      style={{
                        color: theme.primary,
                        fontSize: 12 * scale,
                        fontWeight: '600',
                      }}
                    >
                      {t.preview}
                    </Text>
                  </View>

                  <Text
                    style={{
                      color: theme.text,
                      fontSize: 16 * scale,
                      lineHeight: 24 * scale,
                      marginTop: 7,
                    }}
                  >
                    {t.previewText}
                  </Text>
                </View>
              </SettingSection>

              {/* THÔNG BÁO */}

              <SettingSection
                theme={theme}
                scale={scale}
              >
                <SettingRow
                  icon={
                    settings.notify
                      ? 'notifications-outline'
                      : 'notifications-off-outline'
                  }
                  color="#16B957"
                  title={t.notifications}
                  description={
                    settings.notify
                      ? t.enabled
                      : t.disabled
                  }
                  theme={theme}
                  scale={scale}
                >
                  {renderSwitch(
                    'notify',
                    '#22C55E',
                    t.notifications
                  )}
                </SettingRow>
              </SettingSection>

              {/* KHÔI PHỤC MẶC ĐỊNH */}

              <Pressable
                onPress={() => setResetModal(true)}
                style={({ pressed }) => [
                  styles.resetButton,
                  {
                    backgroundColor: theme.card,
                    borderColor: theme.border,
                    opacity: pressed ? 0.6 : 1,
                  },
                ]}
              >
                <Ionicons
                  name="refresh-outline"
                  size={22}
                  color={theme.danger}
                />

                <Text
                  style={{
                    color: theme.danger,
                    fontSize: 16 * scale,
                    fontWeight: '600',
                  }}
                >
                  {t.reset}
                </Text>
              </Pressable>

              {/* THỜI GIAN CẬP NHẬT */}

              {settings.updatedAt && (
                <View style={styles.lastUpdated}>
                  <Ionicons
                    name="time-outline"
                    size={15}
                    color={theme.secondary}
                  />

                  <Text
                    style={{
                      color: theme.secondary,
                      fontSize: 11 * scale,
                      textAlign: 'center',
                    }}
                  >
                    {t.lastUpdated} ·{' '}
                    {formatDateTime(
                      settings.updatedAt
                    )}
                  </Text>
                </View>
              )}

              {/* FOOTER */}

              <View style={styles.footer}>
                <Text
                  style={{
                    color: theme.secondary,
                    fontSize: 13,
                    fontWeight: '600',
                  }}
                >
                  SettingsApp · Lê Ngọc Khôi
                </Text>

                <Text
                  style={{
                    color: theme.secondary,
                    fontSize: 11,
                    marginTop: 6,
                  }}
                >
                  Nha Trang Edition · v2.0.0
                </Text>
              </View>
            </View>
          </ScrollView>
        )}
      </KeyboardAvoidingView>

      {/* HỘP THOẠI NGÔN NGỮ */}

      <Modal
        visible={languageModal}
        transparent
        animationType="fade"
        onRequestClose={() =>
          setLanguageModal(false)
        }
      >
        <View
          style={[
            styles.overlay,
            { backgroundColor: theme.overlay },
          ]}
        >
          <View
            style={[
              styles.languageBox,
              { backgroundColor: theme.card },
            ]}
          >
            <Ionicons
              name="globe-outline"
              size={40}
              color={theme.primary}
            />

            <Text
              style={{
                color: theme.text,
                fontWeight: '700',
                fontSize: 21 * scale,
                marginVertical: 16,
              }}
            >
              {t.language}
            </Text>

            {['Tiếng Việt', 'English'].map(
              (language, index) => {
                const selected =
                  settings.english === (index === 1);

                return (
                  <Pressable
                    key={language}
                    onPress={() => {
                      updateSetting(
                        'english',
                        index === 1
                      );

                      setLanguageModal(false);
                    }}
                    style={[
                      styles.languageOption,
                      {
                        backgroundColor: selected
                          ? theme.primarySoft
                          : theme.input,
                      },
                    ]}
                  >
                    <Text
                      style={{
                        color: selected
                          ? theme.primary
                          : theme.text,
                        fontSize: 16 * scale,
                        fontWeight: '600',
                      }}
                    >
                      {language}
                    </Text>

                    {selected && (
                      <Ionicons
                        name="checkmark-circle"
                        size={23}
                        color={theme.primary}
                      />
                    )}
                  </Pressable>
                );
              }
            )}

            <Pressable
              onPress={() => setLanguageModal(false)}
              style={{ padding: 17 }}
            >
              <Text
                style={{
                  color: theme.primary,
                  fontSize: 16,
                  fontWeight: '600',
                }}
              >
                {t.cancel}
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* HỘP THOẠI KHÔI PHỤC */}

      <ResetModal
        visible={resetModal}
        onCancel={() => setResetModal(false)}
        onConfirm={handleReset}
        theme={theme}
        scale={scale}
        t={t}
        busy={resetting}
      />

      {/* THÔNG BÁO THÀNH CÔNG */}

      {toast !== '' && (
        <View
          style={[
            styles.toast,
            {
              backgroundColor:
                status === 'error'
                  ? '#DC2626'
                  : '#15803D',
            },
          ]}
        >
          <Ionicons
            name={
              status === 'error'
                ? 'alert-circle-outline'
                : 'checkmark-circle-outline'
            }
            size={21}
            color="#FFFFFF"
          />

          <Text style={styles.toastText}>
            {toast}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

// =============================================
// COMPONENT APP
// =============================================

export default function App() {
  return (
    <SafeAreaProvider>
      <SettingsScreen />
    </SafeAreaProvider>
  );
}

// =============================================
// STYLE GIAO DIỆN
// =============================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  scroll: {
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 40,
  },

  wrapper: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },

  title: {
    fontWeight: '800',
    letterSpacing: -1.3,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 25,
  },

  divider: {
    height: StyleSheet.hairlineWidth,
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingVertical: 14,
  },

  input: {
    padding: 0,
    paddingVertical: 4,
    fontWeight: '600',
    minWidth: 0,
  },

  segment: {
    flexDirection: 'row',
    borderRadius: 14,
    padding: 4,
    marginBottom: 15,
  },

  segmentButton: {
    flex: 1,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
  },

  preview: {
    borderRadius: 15,
    padding: 15,
    marginBottom: 16,
  },

  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    paddingVertical: 18,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderRadius: 19,
    marginTop: 15,
  },

  lastUpdated: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginTop: 20,
  },

  footer: {
    alignItems: 'center',
    marginTop: 22,
    paddingBottom: 15,
  },

  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  languageBox: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 27,
    padding: 23,
    alignItems: 'center',
  },

  languageOption: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 17,
    borderRadius: 15,
    marginBottom: 10,
  },

  toast: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    maxWidth: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 17,
    gap: 9,
    elevation: 5,
    shadowColor: '#000000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  toastText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    flexShrink: 1,
  },
});