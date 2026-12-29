
import React, {
  useState, useEffect, useCallback, useRef,
} from 'react';

import {
  View, Text, TouchableOpacity,
  ActivityIndicator, StatusBar,
  Platform, ScrollView,
} from 'react-native';

import {
  SafeAreaProvider, SafeAreaView,
} from 'react-native-safe-area-context';

import { Ionicons } from '@expo/vector-icons';

import {
  initDatabase, getClasses, getStatistics,
} from './database/database';

import {
  readTheme, writeTheme,
} from './database/studentTools';

import { getTheme } from './constants/theme';
import { Button, IconButton } from './components/UI';

import HomeScreen from './screens/HomeScreen';
import StudentScreen from './screens/StudentScreen';
import ClassScreen from './screens/ClassScreen';
import StatisticsScreen from './screens/StatisticsScreen';
import ProfileScreen from './screens/ProfileScreen';

// ==========================================
// KHOI STUDENT - UNIVERSITY ELITE 2.1
// FINAL EDITION
// Author: Le Ngoc Khoi
// MSSV: CDCNTT18B16
// Class: CDCNTT18B
// ==========================================

const tabs = [
  ['home', 'Tổng quan', 'grid-outline', 'grid'],
  ['students', 'Sinh viên', 'people-outline', 'people'],
  ['classes', 'Lớp học', 'library-outline', 'library'],
  ['stats', 'Thống kê', 'bar-chart-outline', 'bar-chart'],
  ['profile', 'Cá nhân', 'person-outline', 'person'],
];

// Xử lý timeout SQLite
async function withTimeout(promise, ms = 15000) {
  let timer;

  try {
    return await Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => {
          reject(
            new Error(
              'SQLite không phản hồi sau 15 giây. ' +
              'Hãy tải lại ứng dụng hoặc chạy bằng Expo Go.'
            )
          );
        }, ms);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

function StudentApp() {
  const [dark, setDark] = useState(false);
  const [tab, setTab] = useState('home');
  const [openNew, setOpenNew] = useState(false);
  const [loading, setLoading] = useState(true);

  const [message, setMessage] = useState(
    'Đang kết nối cơ sở dữ liệu...'
  );

  const [error, setError] = useState('');
  const [classes, setClasses] = useState([]);
  const [stats, setStats] = useState(null);
  const [version, setVersion] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState(null);

  const startLock = useRef(false);
  const toastTimer = useRef(null);
  const themeQueue = useRef(Promise.resolve());
  const darkRef = useRef(false);

  const t = getTheme(dark);

  // ==========================================
  // HỆ THỐNG THÔNG BÁO TOAST
  // ==========================================

  const notify = useCallback((message, type = 'success') => {
    clearTimeout(toastTimer.current);

    setToast({
      message: String(message),
      type,
    });

    toastTimer.current = setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => clearTimeout(toastTimer.current);
  }, []);

  // ==========================================
  // TẢI VÀ CẬP NHẬT DỮ LIỆU
  // ==========================================

  const loadData = useCallback(async () => {
    const classData = await getClasses();
    const statData = await getStatistics();

    return { classData, statData };
  }, []);

  const applyData = useCallback(({ classData, statData }) => {
    setClasses(classData);
    setStats(statData);
    setVersion(v => v + 1);
  }, []);

  const refresh = useCallback(async () => {
    const data = await withTimeout(loadData());
    applyData(data);
  }, [loadData, applyData]);

  // ==========================================
  // KHỞI TẠO ỨNG DỤNG
  // ==========================================

  const start = useCallback(async () => {
    if (startLock.current) return;

    startLock.current = true;
    setLoading(true);
    setError('');

    try {
      setMessage('Đang kết nối cơ sở dữ liệu...');

      await withTimeout(initDatabase());

      // Khôi phục chế độ giao diện đã lưu
      try {
        const saved = await withTimeout(readTheme());

        darkRef.current = saved;
        setDark(saved);
      } catch (e) {
        console.warn('Không đọc được giao diện đã lưu', e);
      }

      setMessage('Đang tải dữ liệu sinh viên...');

      await refresh();

      console.log('[StudentApp] Data loaded successfully');

    } catch (err) {
      console.error('[StudentApp]', err);

      setError(
        err?.message || 'Không thể mở SQLite.'
      );
    } finally {
      setLoading(false);
      startLock.current = false;
    }
  }, [refresh]);

  useEffect(() => {
    start();
  }, [start]);

  // ==========================================
  // LIGHT / DARK MODE TỰ ĐỘNG LƯU
  // ==========================================

  const toggleDark = useCallback(() => {
    const next = !darkRef.current;

    darkRef.current = next;
    setDark(next);

    themeQueue.current = themeQueue.current
      .catch(() => {})
      .then(() => writeTheme(next))
      .catch(() => {
        notify('Không thể lưu chế độ giao diện.', 'error');
      });
  }, [notify]);

  // ==========================================
  // ĐIỀU HƯỚNG
  // ==========================================

  const handleNewHandled = useCallback(() => {
    setOpenNew(false);
  }, []);

  const navigate = useCallback((key, add = false) => {
    setOpenNew(key === 'students' && add === true);
    setTab(key);
  }, []);

  // ==========================================
  // KÉO XUỐNG LÀM MỚI
  // ==========================================

  const pullRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      await refresh();
      notify('Dữ liệu đã được làm mới.');
    } catch (e) {
      notify(e.message, 'error');
    } finally {
      setRefreshing(false);
    }
  }, [refresh, notify]);

  const status = (
    <StatusBar
      barStyle={dark ? 'light-content' : 'dark-content'}
      backgroundColor={t.background}
    />
  );

  // ==========================================
  // MÀN HÌNH KHỞI ĐỘNG
  // ==========================================

  if (loading || error || !stats) {
    return (
      <SafeAreaView style={{
        flex: 1,
        backgroundColor: t.background,
      }}>
        {status}

        <ScrollView contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 26,
        }}>
          <View style={{
            width: 94,
            height: 94,
            borderRadius: 28,
            backgroundColor: t.navy,
            borderWidth: 1,
            borderColor: t.secondary,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Ionicons name="school" size={49} color={t.gold} />
          </View>

          <Text style={{
            color: t.text,
            fontSize: 30,
            fontWeight: '800',
            marginTop: 20,
          }}>
            KHOI STUDENT
          </Text>

          <Text style={{
            color: t.goldText,
            fontSize: 11,
            fontWeight: '700',
            letterSpacing: 2,
            marginTop: 6,
          }}>
            UNIVERSITY ELITE 2.1
          </Text>

          {error ? (
            <View style={{
              width: '100%',
              maxWidth: 420,
              backgroundColor: t.surface,
              borderWidth: 1,
              borderColor: t.border,
              borderRadius: 20,
              marginTop: 26,
              padding: 20,
            }}>
              <Ionicons
                name="alert-circle-outline"
                size={33}
                color={t.warning}
              />

              <Text style={{
                color: t.text,
                fontSize: 19,
                fontWeight: '800',
                marginTop: 10,
              }}>
                Không thể khởi tạo SQLite
              </Text>

              <Text style={{
                color: t.muted,
                lineHeight: 21,
                marginVertical: 12,
              }}>
                {error}
              </Text>

              {Platform.OS === 'web' && (
                <Text style={{
                  color: t.primary,
                  lineHeight: 20,
                  marginBottom: 14,
                }}>
                  Web Preview có thể không hỗ trợ SQLite.
                  Hãy chuyển sang Android hoặc Expo Go.
                </Text>
              )}

              <Button
                theme={t}
                title="Thử lại kết nối"
                icon="refresh-outline"
                onPress={start}
              />
            </View>
          ) : (
            <>
              <ActivityIndicator
                color={t.primary}
                size="large"
                style={{ marginTop: 28 }}
              />

              <Text style={{
                color: t.muted,
                marginTop: 12,
              }}>
                {message}
              </Text>
            </>
          )}

          <Text style={{
            color: t.muted,
            fontSize: 12,
            marginTop: 34,
          }}>
            Lê Ngọc Khôi · CDCNTT18B16
          </Text>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ==========================================
  // HIỂN THỊ MÀN HÌNH
  // ==========================================

  let screen;

  switch (tab) {
    case 'students':
      screen = (
        <StudentScreen
          theme={t}
          classes={classes}
          refresh={refresh}
          version={version}
          openNew={openNew}
          onNewHandled={handleNewHandled}
          notify={notify}
          refreshing={refreshing}
          onRefresh={pullRefresh}
        />
      );
      break;

    case 'classes':
      screen = (
        <ClassScreen
          theme={t}
          classes={classes}
          refresh={refresh}
          notify={notify}
          refreshing={refreshing}
          onRefresh={pullRefresh}
        />
      );
      break;

    case 'stats':
      screen = (
        <StatisticsScreen
          theme={t}
          stats={stats}
          refreshing={refreshing}
          onRefresh={pullRefresh}
        />
      );
      break;

    case 'profile':
      screen = (
        <ProfileScreen
          theme={t}
          dark={dark}
          toggleDark={toggleDark}
        />
      );
      break;

    default:
      screen = (
        <HomeScreen
          theme={t}
          stats={stats}
          classes={classes}
          onNavigate={navigate}
          refreshing={refreshing}
          onRefresh={pullRefresh}
        />
      );
      break;
  }

  // ==========================================
  // GIAO DIỆN CHÍNH
  // ==========================================

  return (
    <SafeAreaView style={{
      flex: 1,
      backgroundColor: t.background,
    }}>
      {status}

      {/* HEADER */}

      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 18,
        paddingVertical: 13,
        borderBottomWidth: 1,
        borderColor: t.border,
      }}>
        <View style={{
          width: 46,
          height: 46,
          borderRadius: 13,
          backgroundColor: t.navy,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 1,
          borderColor: t.secondary,
        }}>
          <Ionicons name="school" color={t.gold} size={27} />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: 21,
            fontWeight: '800',
            color: t.text,
            letterSpacing: -0.5,
          }}>
            KHOI STUDENT
          </Text>

          <Text style={{
            fontSize: 10,
            fontWeight: '700',
            letterSpacing: 1.8,
            color: t.goldText,
            marginTop: 3,
          }}>
            UNIVERSITY ELITE 2.1
          </Text>
        </View>

        <IconButton
          theme={t}
          icon={dark ? 'sunny-outline' : 'moon-outline'}
          label={dark
            ? 'Chuyển giao diện sáng'
            : 'Chuyển giao diện tối'}
          onPress={toggleDark}
        />
      </View>

      {/* NỘI DUNG */}

      <View style={{ flex: 1 }}>
        {screen}
      </View>

      {/* TOAST PREMIUM */}

      {toast && (
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            top: 78,
            left: 16,
            right: 16,
            zIndex: 99,
            elevation: 8,
            backgroundColor: t.surface,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: toast.type === 'error'
              ? t.danger : t.success,
            padding: 14,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <Ionicons
            name={toast.type === 'error'
              ? 'alert-circle'
              : 'checkmark-circle'}
            color={toast.type === 'error'
              ? t.danger
              : t.success}
            size={25}
          />

          <Text
            accessibilityLiveRegion="polite"
            style={{
              color: t.text,
              flex: 1,
              fontWeight: '700',
            }}
          >
            {toast.message}
          </Text>
        </View>
      )}

      {/* FLOATING BOTTOM NAVIGATION */}

      <View style={{
        paddingHorizontal: 12,
        paddingTop: 6,
        paddingBottom: 8,
        backgroundColor: t.background,
      }}>
        <View style={{
          flexDirection: 'row',
          backgroundColor: t.nav,
          borderRadius: 22,
          paddingVertical: 9,
          paddingHorizontal: 4,
        }}>
          {tabs.map(([key, label, icon, activeIcon]) => {
            const active = tab === key;

            return (
              <TouchableOpacity
                key={key}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                onPress={() => navigate(key)}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  gap: 5,
                  paddingVertical: 3,
                }}
              >
                <View style={{
                  width: 42,
                  height: 30,
                  borderRadius: 10,
                  backgroundColor: active
                    ? '#FFFFFF16'
                    : 'transparent',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Ionicons
                    name={active ? activeIcon : icon}
                    size={22}
                    color={active ? t.gold : t.navMuted}
                  />
                </View>

                <Text
                  numberOfLines={1}
                  style={{
                    color: active ? t.gold : t.navMuted,
                    fontSize: 10,
                    fontWeight: active ? '800' : '500',
                  }}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StudentApp />
    </SafeAreaProvider>
  );
}
