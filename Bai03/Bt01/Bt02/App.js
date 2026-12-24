import React, {
  useState,
  useRef,
  useEffect,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Animated,
  ActivityIndicator,
  useWindowDimensions,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import TextEditor from './components/TextEditor';
import ActionButtons from './components/ActionButtons';
import ClipboardPreview from './components/ClipboardPreview';
import MemoryGallery from './components/MemoryGallery';
import ConfirmDialog from './components/ConfirmDialog';
import PasteDialog from './components/PasteDialog';
import Toast from './components/Toast';
import Footer from './components/Footer';

import {
  lightTheme,
  darkTheme,
} from './constants/theme';

import {
  loadData,
  saveData,
} from './utils/storage';

export default function App() {
  // ====================================
  // KHOI CLIPBOARDAPP - V1.2.1
  // TEXT CAPTURE - FINAL EDITION
  // CLIPBOARD COMPATIBILITY UPDATE
  // Sinh viên: Lê Ngọc Khôi
  // MSSV: CDCNTT18B16
  // ====================================

  const [text, setText] = useState('');
  const [pastedText, setPastedText] = useState('');

  const [dark, setDark] = useState(false);
  const [history, setHistory] = useState([]);
  const [busy, setBusy] = useState(false);

  const [ready, setReady] = useState(false);

  const [storageEnabled, setStorageEnabled] =
    useState(false);

  const [storageStatus, setStorageStatus] =
    useState('loading');

  const [notification, setNotification] =
    useState(null);

  const [confirmAction, setConfirmAction] =
    useState(null);

  // Hộp thoại dán thủ công trên Web
  const [pasteDialogVisible, setPasteDialogVisible] =
    useState(false);

  const inputRef = useRef(null);
  const scrollRef = useRef(null);
  const sequenceRef = useRef(0);
  const busyRef = useRef(false);
  const editorY = useRef(0);

  // Hàng đợi ghi dữ liệu
  const saveQueue = useRef(Promise.resolve());

  const flash = useRef(
    new Animated.Value(0)
  ).current;

  const { width } = useWindowDimensions();

  const wideScreen = width >= 900;

  const theme = dark ? darkTheme : lightTheme;

  // ====================================
  // THÔNG BÁO
  // ====================================

  const notify = (type, title, message) => {
    setNotification({
      type,
      title,
      message,
      id: Date.now(),
    });
  };

  // ====================================
  // ĐỌC DỮ LIỆU KHI KHỞI ĐỘNG
  // ====================================

  useEffect(() => {
    let active = true;

    async function initialize() {
      try {
        const data = await loadData();

        if (!active) return;

        setHistory(data.history);
        setDark(data.dark);

        sequenceRef.current = data.sequence;

        setStorageEnabled(true);
        setStorageStatus('saved');
      } catch (error) {
        if (!active) return;

        // Không ghi đè dữ liệu nếu đọc thất bại
        setStorageEnabled(false);
        setStorageStatus('error');

        notify(
          'warning',
          'Không thể đọc dữ liệu đã lưu',
          'Bạn vẫn có thể sử dụng Clipboard trong phiên hiện tại.'
        );
      } finally {
        if (active) {
          setReady(true);
        }
      }
    }

    initialize();

    return () => {
      active = false;
    };
  }, []);

  // ====================================
  // TỰ ĐỘNG LƯU DỮ LIỆU
  // ====================================

  useEffect(() => {
    if (!ready || !storageEnabled) return;

    let active = true;

    const snapshot = {
      history,
      dark,
      sequence: sequenceRef.current,
    };

    setStorageStatus('saving');

    const task = saveQueue.current
      .catch(() => {})
      .then(() => saveData(snapshot));

    saveQueue.current = task;

    task
      .then(() => {
        if (active) {
          setStorageStatus('saved');
        }
      })
      .catch(() => {
        if (!active) return;

        setStorageStatus('error');

        notify(
          'warning',
          'Không thể lưu dữ liệu',
          'Hãy kiểm tra bộ nhớ thiết bị. Clipboard vẫn có thể hoạt động.'
        );
      });

    return () => {
      active = false;
    };
  }, [
    history,
    dark,
    ready,
    storageEnabled,
  ]);

  // ====================================
  // ẨN BÀN PHÍM
  // ====================================

  const dismissKeyboard = () => {
    inputRef.current?.blur();
    Keyboard.dismiss();
  };

  // ====================================
  // CUỘN VỀ KHU VỰC SOẠN THẢO
  // ====================================

  const scrollToEditor = () => {
    scrollRef.current?.scrollTo({
      y: Math.max(0, editorY.current - 12),
      animated: true,
    });
  };

  // ====================================
  // HIỆU ỨNG MÁY ẢNH
  // ====================================

  const playFlash = () => {
    flash.stopAnimation();
    flash.setValue(0.45);

    Animated.timing(flash, {
      toValue: 0,
      duration: 350,
      useNativeDriver: true,
    }).start();
  };

  // ====================================
  // LƯU LỊCH SỬ - CHỐNG TRÙNG LẶP
  // ====================================

  const addToHistory = (content) => {
    const existing = history.find(
      (item) => item.text === content
    );

    let newItem;

    if (existing) {
      newItem = {
        ...existing,
        createdAt: new Date().toISOString(),
      };
    } else {
      sequenceRef.current += 1;

      newItem = {
        id: String(sequenceRef.current),
        number: sequenceRef.current,
        text: content,
        createdAt: new Date().toISOString(),
      };
    }

    // Giới hạn tối đa 6 thẻ Polaroid
    setHistory((previous) => [
      newItem,
      ...previous.filter(
        (item) => item.text !== content
      ),
    ].slice(0, 6));
  };

  // ====================================
  // COPY - SAO CHÉP VĂN BẢN
  // ====================================

  const copyContent = async (
    content,
    fromHistory = false
  ) => {
    if (busyRef.current || !ready) return;

    if (!content.trim()) {
      notify(
        'warning',
        'Chưa có văn bản',
        'Vui lòng nhập nội dung trước khi sao chép.'
      );

      return;
    }

    busyRef.current = true;
    setBusy(true);

    try {
      const result =
        await Clipboard.setStringAsync(content);

      if (result === false) {
        throw new Error('Clipboard write failed');
      }

      // Ẩn bàn phím sau khi sao chép
      dismissKeyboard();

      addToHistory(content);
      playFlash();

      notify(
        'success',
        fromHistory
          ? 'Sao chép lại thành công!'
          : 'Sao chép thành công!',
        `Đã sao chép ${Array.from(content).length} ký tự vào Clipboard.`
      );
    } catch (error) {
      notify(
        'error',
        'Không thể sao chép',
        Platform.OS === 'web'
          ? 'Hãy kiểm tra quyền Clipboard hoặc mở ứng dụng trong cửa sổ trình duyệt riêng.'
          : 'Không thể ghi vào Clipboard. Vui lòng thử lại.'
      );
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  };

  const handleCopy = () => {
    copyContent(text);
  };

  const handleCopyHistory = (content) => {
    copyContent(content, true);
  };

  // ====================================
  // XỬ LÝ NỘI DUNG ĐÃ DÁN
  // ====================================

  const applyPastedContent = (
    content,
    manual = false
  ) => {
    if (
      typeof content !== 'string' ||
      !content.trim()
    ) {
      notify(
        'warning',
        'Chưa có văn bản',
        'Vui lòng dán nội dung trước khi tiếp tục.'
      );

      return;
    }

    // Hiển thị nội dung đã dán
    setPastedText(content);

    // Đưa nội dung vào khu vực soạn thảo
    setText(content);

    dismissKeyboard();

    notify(
      'success',
      'Dán văn bản thành công!',
      manual
        ? `Đã tiếp nhận ${Array.from(content).length} ký tự bằng chế độ dán thủ công.`
        : `Đã dán ${Array.from(content).length} ký tự từ Clipboard.`
    );
  };

  // ====================================
  // PASTE - DÁN VĂN BẢN
  // ====================================

  const handlePaste = async () => {
    if (busyRef.current || !ready) return;

    busyRef.current = true;
    setBusy(true);

    try {
      // Ưu tiên sử dụng Expo Clipboard API
      const content =
        await Clipboard.getStringAsync();

      if (!content || !content.trim()) {
        setPastedText('');

        notify(
          'warning',
          'Clipboard đang trống',
          'Hãy sao chép văn bản trước khi dán.'
        );

        return;
      }

      applyPastedContent(content);
    } catch (error) {
      // Expo Snack Web có thể chặn Clipboard API
      // do Permissions Policy của iframe.

      if (Platform.OS === 'web') {
        dismissKeyboard();

        // Mở phương án dán thủ công
        setPasteDialogVisible(true);
      } else {
        notify(
          'error',
          'Không thể đọc Clipboard',
          'Vui lòng kiểm tra quyền Clipboard và thử lại.'
        );
      }
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  };

  // ====================================
  // DÁN THỦ CÔNG - WEB COMPATIBILITY
  // ====================================

  const handleManualPaste = (content) => {
    if (
      typeof content !== 'string' ||
      !content.trim()
    ) {
      return;
    }

    setPasteDialogVisible(false);

    applyPastedContent(content, true);
  };

  const handleCancelPaste = () => {
    setPasteDialogVisible(false);
    dismissKeyboard();
  };

  // ====================================
  // CLEAR - XÓA VĂN BẢN
  // ====================================

  const handleClear = () => {
    if (busyRef.current) return;

    if (!text && !pastedText) {
      notify(
        'info',
        'Không có nội dung cần xóa',
        'Không gian soạn thảo đang trống.'
      );

      return;
    }

    dismissKeyboard();

    setConfirmAction({
      type: 'text',
    });
  };

  // ====================================
  // XÓA TỪNG THẺ POLAROID
  // ====================================

  const handleDeleteItem = (item) => {
    if (busyRef.current) return;

    dismissKeyboard();

    setConfirmAction({
      type: 'item',
      id: item.id,
      number: item.number,
    });
  };

  // ====================================
  // XÓA TOÀN BỘ LỊCH SỬ
  // ====================================

  const handleClearHistory = () => {
    if (
      busyRef.current ||
      history.length === 0
    ) {
      return;
    }

    dismissKeyboard();

    setConfirmAction({
      type: 'history',
    });
  };

  // ====================================
  // XÁC NHẬN XÓA
  // ====================================

  const handleConfirm = () => {
    if (!confirmAction) return;

    switch (confirmAction.type) {
      case 'text':
        setText('');
        setPastedText('');

        notify(
          'success',
          'Đã xóa văn bản!',
          'Không gian soạn thảo đã được làm trống.'
        );

        break;

      case 'item':
        setHistory((previous) =>
          previous.filter(
            (item) =>
              item.id !== confirmAction.id
          )
        );

        notify(
          'success',
          'Đã xóa thẻ Polaroid!',
          'Văn bản đã được loại khỏi bộ sưu tập.'
        );

        break;

      case 'history':
        setHistory([]);

        notify(
          'success',
          'Đã xóa bộ sưu tập!',
          'Toàn bộ lịch sử sao chép đã được xóa.'
        );

        break;

      default:
        break;
    }

    setConfirmAction(null);
  };

  // ====================================
  // KHÔI PHỤC VĂN BẢN
  // ====================================

  const handleRestore = (content) => {
    if (busyRef.current) return;

    setText(content);
    scrollToEditor();

    notify(
      'success',
      'Khôi phục thành công!',
      'Văn bản đã được đưa trở lại khu vực soạn thảo.'
    );
  };

  // ====================================
  // CHUYỂN ĐỔI GIAO DIỆN
  // ====================================

  const toggleTheme = () => {
    setDark((previous) => !previous);
  };

  // ====================================
  // NỘI DUNG HỘP THOẠI XÁC NHẬN
  // ====================================

  const dialogTitle =
    confirmAction?.type === 'history'
      ? 'Xóa toàn bộ bộ sưu tập?'
      : confirmAction?.type === 'item'
        ? 'Xóa thẻ Polaroid?'
        : 'Xóa văn bản?';

  const dialogMessage =
    confirmAction?.type === 'history'
      ? 'Tất cả văn bản trong bộ sưu tập sẽ bị xóa. Bạn có muốn tiếp tục không?'
      : confirmAction?.type === 'item'
        ? `Bạn có muốn xóa thẻ số ${String(
            confirmAction.number
          ).padStart(3, '0')} khỏi bộ sưu tập không?`
        : 'Nội dung nhập và nội dung đã dán sẽ được làm trống.';

  // ====================================
  // MÀN HÌNH KHỞI ĐỘNG
  // ====================================

  if (!ready) {
    return (
      <SafeAreaView
        style={[
          styles.loading,
          {
            backgroundColor: theme.background,
          },
        ]}
      >
        <ActivityIndicator
          size="large"
          color={theme.primary}
        />

        <Text
          style={[
            styles.loadingTitle,
            { color: theme.text },
          ]}
        >
          Khoi ClipboardApp.
        </Text>

        <Text
          style={[
            styles.loadingText,
            { color: theme.muted },
          ]}
        >
          Đang chuẩn bị không gian soạn thảo...
        </Text>
      </SafeAreaView>
    );
  }

  // ====================================
  // GIAO DIỆN CHÍNH
  // ====================================

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <StatusBar
        barStyle={
          dark
            ? 'light-content'
            : 'dark-content'
        }
        backgroundColor={theme.background}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }
      >
        <ScrollView
          ref={scrollRef}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={
            styles.scrollContent
          }
        >
          <View
            style={[
              styles.workspace,
              {
                maxWidth: wideScreen ? 1100 : 620,
                paddingHorizontal:
                  width < 360 ? 14 : 20,
              },
            ]}
          >
            {/* HEADER */}

            <Header
              theme={theme}
              dark={dark}
              onToggleTheme={toggleTheme}
            />

            {/* HERO BANNER */}

            <HeroBanner theme={theme} />

            {/* NỘI DUNG CHÍNH */}

            <View
              onLayout={(event) => {
                editorY.current =
                  event.nativeEvent.layout.y;
              }}
              style={[
                styles.mainContent,
                wideScreen && styles.desktopRow,
              ]}
            >
              {/* CỘT BÊN TRÁI */}

              <View
                style={
                  wideScreen
                    ? styles.desktopLeft
                    : undefined
                }
              >
                <TextEditor
                  text={text}
                  onChangeText={setText}
                  theme={theme}
                  inputRef={inputRef}
                />

                <ActionButtons
                  theme={theme}
                  onCopy={handleCopy}
                  onPaste={handlePaste}
                  onClear={handleClear}
                  busy={busy}
                />
              </View>

              {/* CỘT BÊN PHẢI */}

              <View
                style={
                  wideScreen
                    ? styles.desktopRight
                    : undefined
                }
              >
                <ClipboardPreview
                  pastedText={pastedText}
                  theme={theme}
                />

                <MemoryGallery
                  history={history}
                  theme={theme}
                  onRestore={handleRestore}
                  onCopy={handleCopyHistory}
                  onDelete={handleDeleteItem}
                  onClearHistory={
                    handleClearHistory
                  }
                  onScrollTop={scrollToEditor}
                  storageStatus={storageStatus}
                  busy={busy}
                />
              </View>
            </View>

            {/* FOOTER CÁ NHÂN */}

            <Footer theme={theme} />
          </View>
        </ScrollView>

        {/* THÔNG BÁO */}

        <Toast
          notification={notification}
          theme={theme}
        />
      </KeyboardAvoidingView>

      {/* HỘP THOẠI XÁC NHẬN XÓA */}

      <ConfirmDialog
        visible={confirmAction !== null}
        title={dialogTitle}
        message={dialogMessage}
        onCancel={() => setConfirmAction(null)}
        onConfirm={handleConfirm}
        theme={theme}
      />

      {/* HỘP THOẠI DÁN THỦ CÔNG */}

      <PasteDialog
        visible={pasteDialogVisible}
        theme={theme}
        onCancel={handleCancelPaste}
        onConfirm={handleManualPaste}
      />

      {/* HIỆU ỨNG FLASH */}

      <Animated.View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFillObject,
          {
            backgroundColor: '#FFFFFF',
            opacity: flash,
            zIndex: 200,
          },
        ]}
      />
    </SafeAreaView>
  );
}

// ====================================
// STYLES
// ====================================

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : 0,
  },

  flex: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
  },

  workspace: {
    width: '100%',
    paddingTop: 20,
    paddingBottom: 35,
  },

  mainContent: {
    width: '100%',
  },

  desktopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  desktopLeft: {
    flex: 1,
    minWidth: 0,
    marginRight: 24,
  },

  desktopRight: {
    flex: 1,
    minWidth: 0,
  },

  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  loadingTitle: {
    fontSize: 23,
    fontWeight: '800',
    marginTop: 20,
  },

  loadingText: {
    fontSize: 12,
    marginTop: 10,
    textAlign: 'center',
  },
});