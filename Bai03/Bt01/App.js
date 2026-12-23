import React, { useRef, useState } from 'react';
import {
  View, Text, Pressable, Alert, Platform, ScrollView,
  SafeAreaView, StatusBar, useWindowDimensions,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import ActionButton from './components/ActionButton';
import GeometryArt from './components/GeometryArt';
import ResultCard from './components/ResultCard';
import ConfirmDialog from './components/ConfirmDialog';
import SessionStats from './components/SessionStats';
import ActionHistory from './components/ActionHistory';
import { COLORS } from './constants/colors';
import { makeResult } from './utils/session';
import styles from './styles/styles';

const INITIAL_RESULT = {
  title: 'Đang chờ thao tác',
  message: 'Hãy chọn một chức năng để bắt đầu.',
  color: COLORS.yellow, icon: 'clock', time: '',
};

export default function App() {
  const { width } = useWindowDimensions();
  const wide = width >= 800;
  const compact = width < 430;
  const [sessionEnded, setSessionEnded] = useState(false);
  const [dialog, setDialog] = useState(null);
  const [result, setResult] = useState(INITIAL_RESULT);
  const [history, setHistory] = useState([]);
  const nextId = useRef(0);

  // Ghi nhận một lựa chọn đã hoàn tất, không đếm lúc mở hộp thoại.
  function record(title, message, color, icon, outcome = 'confirmed') {
    const entry = { ...makeResult(title, message, color, icon, outcome), id: ++nextId.current };
    setResult(entry);
    setHistory(previous => [entry, ...previous]);
  }

  // Alert API gốc trên thiết bị; Modal tương thích trên Snack Web.
  function showAlert(config) {
    if (Platform.OS === 'web') {
      setDialog(config);
    } else {
      Alert.alert(config.title, config.message, config.buttons, { cancelable: false });
    }
  }

  function handleSave() {
    record('Lưu thông tin thành công!', 'Đã thực hiện thao tác lưu mô phỏng.', COLORS.green, 'check-circle');
    showAlert({
      title: 'Lưu thành công!',
      message: 'Thông tin của bạn đã được lưu thành công (mô phỏng).',
      color: COLORS.green, icon: 'check-circle',
      buttons: [{ text: 'OK' }],
    });
  }

  function handleDelete() {
    showAlert({
      title: 'Xóa dữ liệu?',
      message: 'Bạn có chắc chắn muốn xóa dữ liệu không?',
      color: COLORS.coral, icon: 'trash-2',
      buttons: [
        { text: 'Hủy bỏ', style: 'cancel', onPress: () =>
          record('Đã hủy thao tác xóa', 'Không thực hiện thao tác xóa.', COLORS.yellow, 'rotate-ccw', 'cancelled') },
        { text: 'Đồng ý', style: 'destructive', onPress: () =>
          record('Xóa dữ liệu thành công!', 'Đã thực hiện thao tác xóa mô phỏng.', COLORS.coral, 'trash-2') },
      ],
    });
  }

  function handleExit() {
    showAlert({
      title: 'Kết thúc phiên?',
      message: 'Bạn có muốn kết thúc phiên làm việc không?',
      color: COLORS.purple, icon: 'log-out',
      buttons: [
        { text: 'Hủy bỏ', style: 'cancel', onPress: () =>
          record('Đã hủy thao tác thoát', 'Bạn có thể tiếp tục sử dụng ứng dụng.', COLORS.yellow, 'rotate-ccw', 'cancelled') },
        { text: 'Đồng ý', onPress: () => {
          record('Đã kết thúc phiên làm việc', 'Cảm ơn bạn đã sử dụng Khoi AllertApp!', COLORS.purple, 'check-circle');
          setSessionEnded(true);
        } },
      ],
    });
  }

  function restartSession() {
    setSessionEnded(false);
    setHistory([]);
    setResult({ title: 'Đã bắt đầu phiên mới', message: 'Hãy chọn một thao tác để tiếp tục.', color: COLORS.green, icon: 'refresh-cw', time: '' });
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={[styles.container, wide && styles.wideContainer]}>
          <View style={styles.header}>
            <View style={styles.logo}><Text style={styles.logoText}>K.</Text></View>
            <View style={styles.flex}>
              <Text style={styles.brandName}>Khoi AllertApp</Text>
              <Text style={styles.secondary}>Xác nhận thao tác cá nhân</Text>
            </View>
            <View style={[styles.statusBadge, sessionEnded && styles.offline]}>
              <View style={[styles.statusDot, sessionEnded && { backgroundColor: COLORS.muted }]} />
              <Text style={styles.statusText}>{sessionEnded ? 'Đã kết thúc' : 'Hoạt động'}</Text>
            </View>
          </View>

          <View style={[styles.heroCard, wide && styles.heroWide]}>
            <View style={styles.flex}>
              <Text style={[styles.heroTitle, compact && styles.heroTitleCompact]}>Khoi AllertApp.</Text>
              <Text style={styles.heroSubtitle}>Ứng dụng xác nhận thao tác</Text>
              <Text style={styles.heroDescription}>Thao tác đơn giản. Xác nhận an toàn.</Text>
              <View style={styles.profile}>
                <View style={styles.avatar}><Text style={styles.avatarText}>NK</Text></View>
                <View style={styles.flex}>
                  <Text style={styles.studentName}>Lê Ngọc Khôi</Text>
                  <Text style={styles.secondary}>CDCNTT18B16 · Bài 03 / Bt01</Text>
                </View>
              </View>
            </View>
            {width >= 360 && <GeometryArt compact={compact} />}
          </View>

          <View style={[styles.layout, wide && styles.layoutWide]}>
            <View style={[styles.column, wide && styles.mainColumn]}>
              <Text style={styles.sectionTitle}>{sessionEnded ? 'Phiên làm việc' : 'Chọn thao tác'}</Text>
              {!sessionEnded ? (
                <>
                  <ActionButton title="Lưu thông tin" description="Lưu và nhận thông báo thành công" icon="save" color={COLORS.green} onPress={handleSave} />
                  <ActionButton title="Xóa dữ liệu" description="Xác nhận trước khi xóa" icon="trash-2" color={COLORS.coral} onPress={handleDelete} />
                  <ActionButton title="Thoát" description="Kết thúc phiên làm việc" icon="log-out" color={COLORS.purple} onPress={handleExit} />
                </>
              ) : (
                <View style={styles.endedCard}>
                  <Feather name="check-circle" size={42} color={COLORS.dark} />
                  <Text style={styles.endedTitle}>Hẹn gặp lại, Khôi!</Text>
                  <Text style={styles.secondary}>Phiên làm việc đã kết thúc.</Text>
                  <Pressable accessibilityRole="button" onPress={restartSession}
                    style={({ pressed }) => [styles.restartButton, pressed && styles.pressed]}>
                    <Feather name="refresh-cw" size={18} color={COLORS.white} />
                    <Text style={styles.restartText}>Bắt đầu phiên mới</Text>
                  </Pressable>
                </View>
              )}
              <ResultCard result={result} />
            </View>
            <View style={[styles.column, wide && styles.sideColumn]}>
              <SessionStats history={history} />
              <ActionHistory history={history} />
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerName}>Designed & Developed by Lê Ngọc Khôi</Text>
            <Text style={styles.secondary}>Khoi AllertApp · v1.1 · 2026</Text>
          </View>
        </View>
      </ScrollView>
      <ConfirmDialog dialog={dialog} onClose={() => setDialog(null)} />
    </SafeAreaView>
  );
}