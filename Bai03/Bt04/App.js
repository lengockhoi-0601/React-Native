import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator, Animated, Keyboard, KeyboardAvoidingView, Platform,
  ScrollView, StatusBar, StyleSheet, Text, View, useWindowDimensions,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';

import Header from './components/Header';
import ProfileCard from './components/ProfileCard';
import ProfileStats from './components/ProfileStats';
import ProfileForm from './components/ProfileForm';
import ProfileView from './components/ProfileView';
import ConfirmModal from './components/ConfirmModal';
import Toast from './components/Toast';
import ActionButton from './components/ActionButton';

import { BRAND, DEFAULT_PREFERENCES, getTheme } from './constants/theme';
import { EMPTY_PROFILE } from './constants/profile';
import { loadProfile, saveProfile, deleteProfile, loadPreferences, savePreferences } from './utils/storage';
import { normalizeProfile, validateProfile, sameProfile, splitHobbies } from './utils/validation';
import { openImageLibrary, prepareAvatar } from './utils/avatar';

export default function App() {
  return <SafeAreaProvider><ProfileApp /></SafeAreaProvider>;
}

function ProfileApp() {
  const { width } = useWindowDimensions();
  const desktop = width >= 850;
  const compact = width < 550;
  const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES);
  const theme = getTheme(preferences);
  const [draft, setDraft] = useState({ ...EMPTY_PROFILE });
  const [saved, setSaved] = useState(null);
  const [editing, setEditing] = useState(true);
  const [errors, setErrors] = useState({});
  const [initializing, setInitializing] = useState(true);
  const [readFailed, setReadFailed] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [busy, setBusy] = useState(null);
  const [processingAvatar, setProcessingAvatar] = useState(false);
  const [confirm, setConfirm] = useState(null);
  const [toast, setToast] = useState(null);

  const alive = useRef(false);
  const busyRef = useRef(false);
  const processingRef = useRef(false);
  const pickerToken = useRef(0);
  const prefRef = useRef(DEFAULT_PREFERENCES);
  const prefQueue = useRef(Promise.resolve());
  const toastTimer = useRef(null);
  const scrollRef = useRef(null);
  const transition = useRef(new Animated.Value(1)).current;

  const dirty = editing && !sameProfile(draft, saved);
  const profile = editing ? draft : (saved || EMPTY_PROFILE);
  const status = saved ? (dirty ? 'changed' : 'saved') : 'new';

  function notify(message, type = 'success') {
    if (!alive.current) return;
    clearTimeout(toastTimer.current);
    setToast({ message, type });
    toastTimer.current = setTimeout(() => setToast(null), 3400);
  }

  function dismissToast() {
    clearTimeout(toastTimer.current);
    setToast(null);
  }

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      pickerToken.current += 1;
      clearTimeout(toastTimer.current);
    };
  }, []);

  // Khôi phục hồ sơ và giao diện khi mở app. Không yêu cầu nhập lại.
  useEffect(() => {
    let active = true;
    (async () => {
      setInitializing(true);
      setReadFailed(false);
      const [profileResult, preferenceResult] = await Promise.allSettled([loadProfile(), loadPreferences()]);
      if (!active) return;
      if (preferenceResult.status === 'fulfilled') {
        prefRef.current = preferenceResult.value;
        setPreferences(preferenceResult.value);
      } else {
        notify('Không thể đọc giao diện đã lưu. Đang dùng giao diện mặc định.', 'error');
      }
      if (profileResult.status === 'fulfilled') {
        const data = profileResult.value;
        setSaved(data);
        setDraft(data ? normalizeProfile(data) : { ...EMPTY_PROFILE });
        setEditing(!data);
        setErrors({});
      } else {
        // Không ghi đè hồ sơ nếu chưa đọc được dữ liệu cũ.
        setReadFailed(true);
      }
      setInitializing(false);
    })();
    return () => { active = false; };
  }, [loadAttempt]);

  // Animation nhẹ khi chuyển giữa xem và chỉnh sửa.
  useEffect(() => {
    if (initializing) return;
    transition.setValue(0.5);
    const animation = Animated.timing(transition, { toValue: 1, duration: 230, useNativeDriver: Platform.OS !== 'web' });
    animation.start();
    return () => animation.stop();
  }, [editing, initializing, transition]);

  function handleThemeChange(patch) {
    const next = { ...prefRef.current, ...patch };
    prefRef.current = next;
    setPreferences(next);
    // Xếp hàng thao tác ghi để màu chọn cuối cùng không bị lần ghi trước ghi đè.
    prefQueue.current = prefQueue.current.catch(() => {}).then(() => savePreferences(next)).catch(() => {
      if (prefRef.current === next) notify('Không thể lưu tùy chọn giao diện.', 'error');
    });
  }

  function handleChange(key, text) {
    if (busyRef.current) return;
    setDraft(old => ({ ...old, [key]: text }));
    setErrors(old => ({ ...old, [key]: undefined }));
  }

  function handleToggleHobby(name) {
    if (busyRef.current) return;
    const tags = splitHobbies(draft.hobbies);
    const key = name.toLocaleLowerCase('vi');
    const found = tags.some(t => t.toLocaleLowerCase('vi') === key);
    const next = (found ? tags.filter(t => t.toLocaleLowerCase('vi') !== key) : [...tags, name]).join(', ');
    if (next.length > 250) {
      notify('Sở thích chỉ được tối đa 250 ký tự.', 'error');
      return;
    }
    handleChange('hobbies', next);
  }

  function invalidatePicker() {
    pickerToken.current += 1;
    processingRef.current = false;
    setProcessingAvatar(false);
  }

  async function chooseAvatar() {
    if (busyRef.current || processingRef.current || !editing) return;
    const token = ++pickerToken.current;
    const current = () => alive.current && token === pickerToken.current;
    try {
      // Gọi ngay trong sự kiện bấm; không await kiểm tra quyền trước trên Web.
      const result = await openImageLibrary();
      if (!current() || busyRef.current || result.canceled || !result.assets?.[0]) return;
      processingRef.current = true;
      setProcessingAvatar(true);
      const avatar = await prepareAvatar(result.assets[0]);
      if (!current()) return;
      setDraft(old => ({ ...old, avatar }));
      notify('Đã chọn ảnh. Hãy lưu hồ sơ để giữ ảnh.');
    } catch (error) {
      if (current()) notify('Không thể xử lý ảnh. Hãy chọn ảnh JPG hoặc PNG khác.', 'error');
    } finally {
      if (current()) {
        processingRef.current = false;
        setProcessingAvatar(false);
      }
    }
  }

  function removeAvatar() {
    if (busyRef.current || processingRef.current) return;
    invalidatePicker();
    handleChange('avatar', '');
  }

  function goTop() {
    Keyboard.dismiss();
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  }

  async function handleSave() {
    if (busyRef.current || processingRef.current || !editing || readFailed) return;
    const data = normalizeProfile(draft);
    const issues = validateProfile(data);
    setErrors(issues);
    if (Object.keys(issues).length) {
      notify('Vui lòng kiểm tra các trường thông tin được đánh dấu.', 'error');
      return;
    }

    busyRef.current = true;
    invalidatePicker();
    setBusy('save');
    try {
      const result = await saveProfile(data, saved);
      if (!alive.current) return;
      setSaved(result);
      setDraft(normalizeProfile(result));
      setErrors({});
      setEditing(false);
      goTop();
      notify(saved ? 'Cập nhật hồ sơ thành công!' : 'Lưu hồ sơ thành công!');
    } catch (error) {
      notify('Không thể lưu hồ sơ. Dữ liệu đang nhập vẫn được giữ.', 'error');
    } finally {
      busyRef.current = false;
      if (alive.current) setBusy(null);
    }
  }

  function startEdit() {
    if (busyRef.current || !saved) return;
    setDraft(normalizeProfile(saved));
    setErrors({});
    setEditing(true);
  }

  function discardDraft() {
    invalidatePicker();
    setDraft(saved ? normalizeProfile(saved) : { ...EMPTY_PROFILE });
    setErrors({});
    setEditing(!saved);
    setConfirm(null);
    Keyboard.dismiss();
  }

  function requestCancel() {
    if (busyRef.current) return;
    if (dirty || processingRef.current) setConfirm('discard');
    else discardDraft();
  }

  function requestDelete() {
    if (saved && !busyRef.current) {
      Keyboard.dismiss();
      setConfirm('delete');
    }
  }

  async function confirmAction() {
    if (busyRef.current) return;
    if (confirm === 'discard') {
      discardDraft();
      notify('Đã bỏ thay đổi chưa lưu.');
      return;
    }
    if (confirm !== 'delete' || !saved) return;

    busyRef.current = true;
    invalidatePicker();
    setBusy('delete');
    try {
      await deleteProfile();
      if (!alive.current) return;
      setSaved(null);
      setDraft({ ...EMPTY_PROFILE });
      setErrors({});
      setEditing(true);
      setConfirm(null);
      goTop();
      notify('Đã xóa hồ sơ cá nhân.');
    } catch (error) {
      setConfirm(null);
      notify('Không thể xóa hồ sơ. Vui lòng thử lại.', 'error');
    } finally {
      busyRef.current = false;
      if (alive.current) setBusy(null);
    }
  }

  async function copyText(value, label) {
    try {
      const copied = await Clipboard.setStringAsync(value);
      if (!copied) throw new Error('Clipboard blocked');
      notify('Đã sao chép ' + label.toLowerCase() + '.');
    } catch (error) {
      notify('Trình duyệt không cho phép sao chép. Hãy bôi đen và sao chép thủ công.', 'error');
    }
  }

  const formOrView = (
    <Animated.View style={{ opacity: transition, minWidth: 0 }}>
      {editing ? <ProfileForm profile={draft} saved={saved} theme={theme} errors={errors}
        busy={!!busy} processingAvatar={processingAvatar} onChange={handleChange} onSave={handleSave}
        onCancel={requestCancel} onDelete={requestDelete} onChooseAvatar={chooseAvatar}
        onRemoveAvatar={removeAvatar} onToggleHobby={handleToggleHobby} />
        : <ProfileView profile={saved} theme={theme} onEdit={startEdit} onDelete={requestDelete} onCopy={copyText} busy={!!busy} />}
    </Animated.View>
  );

  const stats = <ProfileStats profile={profile} saved={saved} theme={theme} status={status} />;

  return (
    <LinearGradient colors={theme.pageGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.root}>
      <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} />
      <SafeAreaView style={styles.root}>
        {initializing || readFailed ? (
          <View style={styles.loading}>
            <View style={[styles.loadingLogo, { backgroundColor: theme.button }]}><Text style={styles.loadingLogoText}>K.</Text></View>
            <Text style={[styles.loadingTitle, { color: theme.text }]}>{BRAND.name}</Text>
            {initializing ? <><ActivityIndicator size="large" color={theme.primary} /><Text style={{ color: theme.muted }}>Đang đọc hồ sơ…</Text></>
              : <><Text style={{ color: theme.danger, textAlign: 'center', lineHeight: 21 }}>Không thể đọc hồ sơ đã lưu. Ứng dụng chưa ghi đè dữ liệu cũ.</Text>
                  <ActionButton title="Thử lại" icon="refresh-outline" onPress={() => setLoadAttempt(x => x + 1)} theme={theme} /></>}
          </View>
        ) : (
          <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView ref={scrollRef} keyboardShouldPersistTaps="handled"
              contentContainerStyle={[styles.scroll, { paddingHorizontal: desktop ? 30 : 14 }]}
              showsVerticalScrollIndicator={false}>
              <View style={styles.container}>
                <Header preferences={preferences} theme={theme} onThemeChange={handleThemeChange} compact={compact} />
                <View style={styles.intro}>
                  <Text style={[styles.kicker, { color: theme.primary }]}>HỒ SƠ CÁ NHÂN</Text>
                  <Text style={[styles.headline, { color: theme.text, fontSize: desktop ? 38 : 28 }]}>
                    {saved?.fullName ? 'Xin chào, ' + saved.fullName.trim().split(/\s+/).pop() + '.' : 'Không gian của bạn.'}
                  </Text>
                  <Text style={[styles.subheading, { color: theme.muted }]}>
                    {editing ? 'Điền thông tin để tạo dấu ấn cá nhân của bạn.' : 'Xem và quản lý thông tin cá nhân đã lưu.'}
                  </Text>
                </View>

                {dirty && saved && <View style={[styles.changeBanner, { backgroundColor: theme.tint, borderColor: theme.border }]}><Ionicons name="create-outline" size={18} color={theme.primary} /><Text style={{ color: theme.text, fontSize: 12, flex: 1 }}>Bạn có thay đổi chưa lưu.</Text></View>}

                {desktop ? (
                  <View style={styles.dashboard}>
                    <View style={styles.left}><ProfileCard profile={profile} theme={theme} status={status} />{stats}</View>
                    <View style={styles.right}>{formOrView}</View>
                  </View>
                ) : (
                  <View style={styles.mobile}><ProfileCard profile={profile} theme={theme} status={status} />{formOrView}{stats}</View>
                )}

                <View style={[styles.footer, { borderTopColor: theme.border }]}>
                  <Text style={{ color: theme.text, fontSize: 13, fontWeight: '800' }}>{BRAND.name} · v{BRAND.version}</Text>
                  <Text style={[styles.footerText, { color: theme.muted }]}>Lê Ngọc Khôi · CDCNTT18B16{'\n'}React Native · Expo · AsyncStorage</Text>
                </View>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        )}
        <ConfirmModal kind={confirm} theme={theme} loading={busy === 'delete'} onCancel={() => { if (!busyRef.current) setConfirm(null); }} onConfirm={confirmAction} />
        <Toast toast={toast} theme={theme} onDismiss={dismissToast} />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { alignItems: 'center', flexGrow: 1, paddingTop: 16, paddingBottom: 30 },
  container: { width: '100%', maxWidth: 1160, gap: 22 },
  intro: { gap: 7, paddingVertical: 3 },
  kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 2 },
  headline: { fontWeight: '900', letterSpacing: -1.1 },
  subheading: { fontSize: 14, lineHeight: 22 },
  dashboard: { flexDirection: 'row', alignItems: 'flex-start', gap: 19 },
  left: { flex: 0.9, minWidth: 0, gap: 12 },
  right: { flex: 1.1, minWidth: 0 },
  mobile: { gap: 13 },
  changeBanner: { flexDirection: 'row', alignItems: 'center', borderRadius: 12, borderWidth: 1, gap: 8, padding: 11 },
  footer: { borderTopWidth: 1, paddingTop: 19, paddingBottom: 9, alignItems: 'center', gap: 8 },
  footerText: { fontSize: 11, lineHeight: 19, textAlign: 'center' },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 17 },
  loadingLogo: { width: 78, height: 78, alignItems: 'center', justifyContent: 'center', borderRadius: 24 },
  loadingLogoText: { color: '#FFF', fontSize: 43, fontWeight: '900' },
  loadingTitle: { fontSize: 24, fontWeight: '900' },
});