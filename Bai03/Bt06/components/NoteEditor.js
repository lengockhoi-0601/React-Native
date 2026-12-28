import React, {
  useState,
  useEffect,
  useRef,
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  AppState,
  Alert,
  BackHandler,
  Animated,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';

import {
  CATEGORIES,
  formatDate,
} from '../constants/theme';

import {
  saveDraft,
  clearDraft,
} from '../utils/storage';

// Clipboard dự phòng cho Expo Snack Web
let internalClipboard = '';

const serif = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  web: 'Georgia',
});

export default function NoteEditor({
  note,
  colors,
  onSave,
  onClose,
  onToast,
}) {
  const [title, setTitle] = useState(
    note?.title || ''
  );

  const [content, setContent] = useState(
    note?.content || ''
  );

  const [category, setCategory] = useState(
    note?.category || 'Cá nhân'
  );

  const [important, setImportant] = useState(
    note?.important || false
  );

  const [saving, setSaving] = useState(false);

  const [saveStatus, setSaveStatus] = useState(
    'Đang soạn thảo'
  );

  // =====================================
  // REFS
  // =====================================

  const activeRef = useRef(true);
  const busyRef = useRef(false);
  const dirtyRef = useRef(false);
  const draftRef = useRef(null);
  const timerRef = useRef(null);
  const revisionRef = useRef(0);
  const queueRef = useRef(Promise.resolve());

  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  const translateY = useRef(
    new Animated.Value(12)
  ).current;

  const createdAt = useRef(
    note?.createdAt || new Date().toISOString()
  ).current;

  const noteId = useRef(
    note?.id ||
      Date.now().toString() +
        Math.random().toString(36).slice(2, 8)
  ).current;

  draftRef.current = {
    id: note?.id || null,
    title,
    content,
    category,
    important,
    createdAt,
    updatedAt: new Date().toISOString(),
  };

  const wordCount = content.trim()
    ? content.trim().split(/\s+/).length
    : 0;

  // =====================================
  // THÔNG BÁO
  // =====================================

  const notify = (type, title, message) => {
    if (onToast) {
      onToast({
        type,
        title,
        message,
      });
    } else if (Platform.OS === 'web') {
      window.alert(`${title}\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  // =====================================
  // HIỆU ỨNG XUẤT HIỆN
  // =====================================

  useEffect(() => {
    const animation = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 280,
        useNativeDriver: Platform.OS !== 'web',
      }),

      Animated.timing(translateY, {
        toValue: 0,
        duration: 280,
        useNativeDriver: Platform.OS !== 'web',
      }),
    ]);

    animation.start();

    return () => animation.stop();
  }, []);

  // =====================================
  // HÀNG ĐỢI LƯU TRỮ
  // =====================================

  const enqueue = (operation) => {
    const task = queueRef.current
      .catch(() => {})
      .then(operation);

    queueRef.current = task;

    return task;
  };

  const cancelAutoSave = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  // =====================================
  // ASYNCSTORAGE: LƯU BẢN NHÁP
  // =====================================

  const persistDraft = async (force = false) => {
    if (!activeRef.current) return;

    if (busyRef.current && !force) return;

    if (!dirtyRef.current) return;

    const snapshot = {
      ...draftRef.current,
      updatedAt: new Date().toISOString(),
    };

    const currentRevision = revisionRef.current;

    try {
      if (activeRef.current) {
        setSaveStatus('Đang lưu bản nháp...');
      }

      // Xóa bản nháp nếu ghi chú mới hoàn toàn trống
      if (
        !snapshot.title.trim() &&
        !snapshot.content.trim() &&
        !snapshot.id &&
        !snapshot.important
      ) {
        await enqueue(() => clearDraft());

        if (
          activeRef.current &&
          revisionRef.current === currentRevision
        ) {
          dirtyRef.current = false;
          setSaveStatus('Đang soạn thảo');
        }

        return;
      }

      // Lưu bản nháp vào AsyncStorage
      await enqueue(() => saveDraft(snapshot));

      console.log(
        '[Khoi Notes] Lưu bản nháp thành công'
      );

      // Không báo đã lưu nếu người dùng vừa nhập thêm
      if (
        activeRef.current &&
        revisionRef.current === currentRevision
      ) {
        dirtyRef.current = false;

        setSaveStatus('Bản nháp đã lưu');
      }
    } catch (error) {
      console.error(
        '[Khoi Notes] Lỗi lưu bản nháp:',
        error
      );

      if (
        activeRef.current &&
        revisionRef.current === currentRevision
      ) {
        setSaveStatus('Lỗi lưu bản nháp');
      }

      throw error;
    }
  };

  // =====================================
  // TỰ ĐỘNG LƯU SAU 500MS
  // =====================================

  useEffect(() => {
    cancelAutoSave();

    if (
      saving ||
      busyRef.current ||
      !dirtyRef.current
    ) {
      return;
    }

    setSaveStatus('Đang lưu bản nháp...');

    timerRef.current = setTimeout(() => {
      timerRef.current = null;

      persistDraft().catch((error) => {
        console.error(
          '[Khoi Notes] AutoSave:',
          error
        );
      });
    }, 500);

    return cancelAutoSave;
  }, [
    title,
    content,
    category,
    important,
    saving,
  ]);

  // =====================================
  // APPSTATE: LƯU KHI CHẠY NỀN
  // =====================================

  useEffect(() => {
    activeRef.current = true;

    const saveCurrentDraft = () => {
      cancelAutoSave();

      persistDraft().catch((error) => {
        console.error(
          '[Khoi Notes] Background AutoSave:',
          error
        );
      });
    };

    const subscription = AppState.addEventListener(
      'change',
      (state) => {
        console.log(
          '[Khoi Notes] AppState:',
          state
        );

        if (
          state === 'background' ||
          state === 'inactive'
        ) {
          saveCurrentDraft();
        }
      }
    );

    // Hỗ trợ chuyển tab trên Expo Snack Web
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        console.log(
          '[Khoi Notes] Web chuyển sang background'
        );

        saveCurrentDraft();
      }
    };

    if (
      Platform.OS === 'web' &&
      typeof document !== 'undefined' &&
      typeof window !== 'undefined'
    ) {
      document.addEventListener(
        'visibilitychange',
        handleVisibility
      );

      window.addEventListener(
        'blur',
        saveCurrentDraft
      );

      window.addEventListener(
        'pagehide',
        saveCurrentDraft
      );
    }

    return () => {
      activeRef.current = false;

      cancelAutoSave();

      subscription.remove();

      if (
        Platform.OS === 'web' &&
        typeof document !== 'undefined' &&
        typeof window !== 'undefined'
      ) {
        document.removeEventListener(
          'visibilitychange',
          handleVisibility
        );

        window.removeEventListener(
          'blur',
          saveCurrentDraft
        );

        window.removeEventListener(
          'pagehide',
          saveCurrentDraft
        );
      }
    };
  }, []);

  // =====================================
  // CẬP NHẬT DỮ LIỆU BẢN NHÁP
  // =====================================

  const markDirty = (changes) => {
    dirtyRef.current = true;

    revisionRef.current += 1;

    draftRef.current = {
      ...draftRef.current,
      ...changes,
      updatedAt: new Date().toISOString(),
    };

    setSaveStatus('Đang soạn thảo');
  };

  // Thay đổi tiêu đề
  const changeTitle = (value) => {
    markDirty({
      title: value,
    });

    setTitle(value);
  };

  // Thay đổi nội dung
  const changeContent = (value) => {
    markDirty({
      content: value,
    });

    setContent(value);
  };

  // Thay đổi danh mục
  const changeCategory = (value) => {
    if (value === draftRef.current.category) {
      return;
    }

    markDirty({
      category: value,
    });

    setCategory(value);
  };

  // Đánh dấu quan trọng
  const toggleImportant = () => {
    const value = !draftRef.current.important;

    markDirty({
      important: value,
    });

    setImportant(value);
  };

  // =====================================
  // CLIPBOARD: SAO CHÉP
  // =====================================

  const handleCopy = async () => {
    const value = draftRef.current.content;

    if (!value.trim()) {
      notify(
        'info',
        'Chưa có nội dung',
        'Hãy nhập nội dung cần sao chép.'
      );

      return;
    }

    // Xử lý riêng cho Expo Snack Web
    if (Platform.OS === 'web') {
      internalClipboard = value;

      try {
        const copied = await Clipboard.setStringAsync(
          value
        );

        if (copied === false) {
          throw new Error(
            'Clipboard unavailable'
          );
        }

        Keyboard.dismiss();

        notify(
          'success',
          'Đã sao chép',
          'Nội dung đã được lưu vào Clipboard.'
        );
      } catch (error) {
        console.warn(
          'Clipboard Web:',
          error
        );

        Keyboard.dismiss();

        notify(
          'success',
          'Đã sao chép nội bộ',
          'Nội dung đã được lưu vào bộ nhớ tạm Khoi Notes.'
        );
      }

      return;
    }

    // Android và iOS
    try {
      const copied = await Clipboard.setStringAsync(
        value
      );

      if (copied === false) {
        throw new Error(
          'Clipboard unavailable'
        );
      }

      Keyboard.dismiss();

      notify(
        'success',
        'Đã sao chép',
        'Nội dung đã được lưu vào Clipboard.'
      );
    } catch (error) {
      console.warn(
        'Clipboard copy:',
        error
      );

      notify(
        'error',
        'Không thể sao chép',
        'Vui lòng thử lại.'
      );
    }
  };

  // =====================================
  // CLIPBOARD: DÁN NỘI DUNG
  // =====================================

  const handlePaste = async () => {
    let value = '';
    let usedFallback = false;

    try {
      value = await Clipboard.getStringAsync();
    } catch (error) {
      console.warn(
        'Clipboard read:',
        error
      );
    }

    // Clipboard dự phòng trên Web
    if (!value && Platform.OS === 'web') {
      value = internalClipboard;

      usedFallback = Boolean(value);
    }

    if (!value) {
      notify(
        'error',
        'Không thể dán',
        Platform.OS === 'web'
          ? 'Hãy sao chép nội dung trong Khoi Notes trước.'
          : 'Clipboard trống hoặc không thể truy cập.'
      );

      return;
    }

    if (
      !activeRef.current ||
      busyRef.current
    ) {
      return;
    }

    const previous = draftRef.current.content;

    const nextContent = previous
      ? `${previous}\n${value}`
      : value;

    changeContent(nextContent);

    Keyboard.dismiss();

    notify(
      'success',
      'Đã dán nội dung',
      usedFallback
        ? 'Nội dung được dán từ bộ nhớ tạm Khoi Notes.'
        : 'Nội dung đã được thêm vào ghi chú.'
    );
  };

  // =====================================
  // KEYBOARD: ẨN BÀN PHÍM
  // =====================================

  const handleHideKeyboard = () => {
    Keyboard.dismiss();
  };

  // =====================================
  // LƯU GHI CHÚ CHÍNH THỨC
  // =====================================

  const handleSave = async () => {
    if (busyRef.current) return;

    const snapshot = {
      ...draftRef.current,
    };

    if (!snapshot.title.trim()) {
      notify(
        'error',
        'Thiếu tiêu đề',
        'Vui lòng nhập tiêu đề ghi chú.'
      );

      return;
    }

    busyRef.current = true;

    cancelAutoSave();

    setSaving(true);

    Keyboard.dismiss();

    try {
      // Chờ các thao tác lưu bản nháp hoàn tất
      await queueRef.current.catch(() => {});

      const newNote = {
        id: noteId,
        title: snapshot.title.trim(),
        content: snapshot.content.trim(),
        category: snapshot.category,
        important: snapshot.important,
        createdAt,
        updatedAt: new Date().toISOString(),
      };

      await onSave(newNote);

      await enqueue(() => clearDraft());

      activeRef.current = false;
      dirtyRef.current = false;

      console.log(
        '[Khoi Notes] Lưu ghi chú thành công'
      );

      await onClose();
    } catch (error) {
      console.error(
        '[Khoi Notes] Lỗi lưu ghi chú:',
        error
      );

      busyRef.current = false;
      activeRef.current = true;

      setSaving(false);

      notify(
        'error',
        'Không thể lưu ghi chú',
        'Vui lòng thử lại.'
      );
    }
  };

  // =====================================
  // QUAY LẠI VÀ LƯU BẢN NHÁP
  // =====================================

  const handleBack = async () => {
    if (busyRef.current) return;

    busyRef.current = true;

    cancelAutoSave();

    setSaving(true);

    Keyboard.dismiss();

    try {
      await persistDraft(true);

      await queueRef.current.catch(() => {});

      activeRef.current = false;

      await onClose();
    } catch (error) {
      console.error(
        '[Khoi Notes] Lỗi lưu bản nháp:',
        error
      );

      busyRef.current = false;
      activeRef.current = true;

      setSaving(false);

      notify(
        'error',
        'Lỗi lưu bản nháp',
        'Vui lòng thử lại.'
      );
    }
  };

  // =====================================
  // BACKHANDLER: NÚT BACK ANDROID
  // =====================================

  const backHandlerRef = useRef(handleBack);

  backHandlerRef.current = handleBack;

  useEffect(() => {
    if (Platform.OS !== 'android') {
      return;
    }

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        backHandlerRef.current();

        return true;
      }
    );

    return () => subscription.remove();
  }, []);

  // =====================================
  // MÀU TRẠNG THÁI BẢN NHÁP
  // =====================================

  const statusColor =
    saveStatus === 'Bản nháp đã lưu'
      ? colors.success
      : saveStatus === 'Lỗi lưu bản nháp'
      ? colors.danger
      : saveStatus === 'Đang lưu bản nháp...'
      ? '#D5A329'
      : colors.secondary;

  // =====================================
  // GIAO DIỆN MODERN EDITORIAL 2.0
  // =====================================

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }
    >
      {/* HEADER */}

      <View
        style={[
          styles.header,
          {
            borderBottomColor: colors.border,
          },
        ]}
      >
        <TouchableOpacity
          disabled={saving}
          onPress={handleBack}
          style={[
            styles.backButton,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <Ionicons
            name="arrow-back"
            size={23}
            color={colors.text}
          />
        </TouchableOpacity>

        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.headerTitle,
              {
                color: colors.text,
              },
            ]}
          >
            The Editor.
          </Text>

          <View style={styles.statusRow}>
            <View
              style={[
                styles.dot,
                {
                  backgroundColor: statusColor,
                },
              ]}
            />

            <Text
              style={{
                color: statusColor,
                fontSize: 10,
                fontWeight:
                  saveStatus === 'Bản nháp đã lưu'
                    ? '600'
                    : '400',
              }}
            >
              {saveStatus}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          disabled={saving}
          onPress={handleSave}
          style={[
            styles.saveButton,
            {
              backgroundColor: colors.primary,
              opacity: saving ? 0.6 : 1,
            },
          ]}
        >
          <Ionicons
            name="checkmark"
            size={20}
            color={colors.onPrimary}
          />

          <Text
            style={{
              color: colors.onPrimary,
              fontWeight: '700',
              fontSize: 13,
            }}
          >
            {saving ? 'Đang lưu' : 'Lưu'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* NỘI DUNG SOẠN THẢO */}

      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Animated.View
          style={{
            opacity,
            transform: [{ translateY }],
          }}
        >
          <Text
            style={[
              styles.eyebrow,
              {
                color: colors.secondary,
              },
            ]}
          >
            PERSONAL JOURNAL /{' '}
            {note?.id ? 'EDIT ENTRY' : 'NEW ENTRY'}
          </Text>

          {/* TIÊU ĐỀ */}

          <TextInput
            value={title}
            onChangeText={changeTitle}
            editable={!saving}
            multiline
            placeholder="Tiêu đề của bạn..."
            placeholderTextColor={colors.secondary}
            style={[
              styles.titleInput,
              {
                color: colors.text,
              },
            ]}
          />

          {/* NGÀY TẠO VÀ QUAN TRỌNG */}

          <View style={styles.metadata}>
            <Ionicons
              name="calendar-outline"
              size={17}
              color={colors.secondary}
            />

            <Text
              style={{
                flex: 1,
                color: colors.secondary,
                fontSize: 12,
              }}
            >
              {formatDate(createdAt)}
            </Text>

            <TouchableOpacity
              disabled={saving}
              onPress={toggleImportant}
              style={[
                styles.starButton,
                {
                  backgroundColor: important
                    ? '#F5D77E'
                    : colors.surfaceAlt,
                },
              ]}
            >
              <Ionicons
                name={
                  important
                    ? 'star'
                    : 'star-outline'
                }
                size={23}
                color={
                  important
                    ? '#17283E'
                    : colors.text
                }
              />
            </TouchableOpacity>
          </View>

          <View style={styles.accentLine} />

          {/* DANH MỤC */}

          <Text
            style={[
              styles.label,
              {
                color: colors.secondary,
              },
            ]}
          >
            COLLECTION / DANH MỤC
          </Text>

          <View style={styles.categories}>
            {CATEGORIES.map((item) => {
              const selected =
                category === item.name;

              return (
                <TouchableOpacity
                  key={item.name}
                  disabled={saving}
                  onPress={() =>
                    changeCategory(item.name)
                  }
                  style={[
                    styles.chip,
                    {
                      backgroundColor: selected
                        ? colors.primary
                        : item.background,
                    },
                  ]}
                >
                  <Ionicons
                    name={item.icon}
                    size={16}
                    color={
                      selected
                        ? colors.onPrimary
                        : item.ink
                    }
                  />

                  <Text
                    style={{
                      color: selected
                        ? colors.onPrimary
                        : '#17283E',
                      fontSize: 12,
                      fontWeight: '600',
                    }}
                  >
                    {item.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* NỘI DUNG GHI CHÚ */}

          <Text
            style={[
              styles.label,
              {
                color: colors.secondary,
              },
            ]}
          >
            THE STORY / NỘI DUNG
          </Text>

          <TextInput
            value={content}
            onChangeText={changeContent}
            editable={!saving}
            multiline
            textAlignVertical="top"
            placeholder="Mỗi ý tưởng đều bắt đầu từ một dòng chữ..."
            placeholderTextColor={colors.secondary}
            style={[
              styles.contentInput,
              {
                color: colors.text,
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          />

          {/* ĐẾM TỪ VÀ KÝ TỰ */}

          <View style={styles.counterRow}>
            <Text
              style={{
                color: colors.secondary,
                fontSize: 11,
              }}
            >
              {wordCount} từ
            </Text>

            <Text
              style={{
                color: colors.secondary,
                fontSize: 11,
              }}
            >
              {content.length} ký tự
            </Text>
          </View>

          {/* THANH CÔNG CỤ */}

          <View style={styles.toolbar}>
            {[
              {
                icon: 'copy-outline',
                label: 'Sao chép',
                action: handleCopy,
              },
              {
                icon: 'clipboard-outline',
                label: 'Dán',
                action: handlePaste,
              },
              {
                icon: 'chevron-down-circle-outline',
                label: 'Ẩn bàn phím',
                action: handleHideKeyboard,
              },
            ].map((item) => (
              <TouchableOpacity
                key={item.label}
                disabled={saving}
                onPress={item.action}
                style={[
                  styles.tool,
                  {
                    backgroundColor: colors.surfaceAlt,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={24}
                  color={colors.text}
                />

                <Text
                  style={{
                    color: colors.text,
                    fontSize: 11,
                    fontWeight: '600',
                  }}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* FOOTER */}

          <View
            style={[
              styles.footer,
              {
                borderTopColor: colors.border,
              },
            ]}
          >
            <View style={styles.privacy}>
              <Ionicons
                name="shield-checkmark-outline"
                size={17}
                color={colors.success}
              />

              <Text
                style={{
                  color: colors.secondary,
                  fontSize: 11,
                }}
              >
                Nội dung được lưu trên thiết bị
              </Text>
            </View>

            <Text
              style={[
                styles.signature,
                {
                  color: colors.text,
                },
              ]}
            >
              Write it. Remember it.
            </Text>

            <Text
              style={[
                styles.edition,
                {
                  color: colors.secondary,
                },
              ]}
            >
              KHOI NOTES — MODERN EDITORIAL 2.0
            </Text>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// =====================================
// STYLESHEET
// =====================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 17,
    gap: 12,
    borderBottomWidth: 1,
  },

  backButton: {
    width: 43,
    height: 43,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    fontFamily: serif,
    fontSize: 23,
    fontWeight: 'bold',
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },

  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 17,
    paddingVertical: 13,
    borderRadius: 11,
  },

  scroll: {
    padding: 22,
    paddingBottom: 35,
    width: '100%',
    maxWidth: 850,
    alignSelf: 'center',
  },

  eyebrow: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.7,
    marginBottom: 17,
  },

  titleInput: {
    fontFamily: serif,
    fontSize: 33,
    fontWeight: 'bold',
    letterSpacing: -0.7,
    paddingVertical: 10,
  },

  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },

  starButton: {
    padding: 10,
    borderRadius: 11,
  },

  accentLine: {
    width: 55,
    height: 4,
    backgroundColor: '#F5D77E',
    marginTop: 20,
    marginBottom: 28,
  },

  label: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    marginBottom: 13,
  },

  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 28,
  },

  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 25,
  },

  contentInput: {
    minHeight: 280,
    borderWidth: 1,
    borderRadius: 13,
    padding: 20,
    fontSize: 16,
    lineHeight: 28,
  },

  counterRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 15,
    marginTop: 12,
    marginBottom: 24,
  },

  toolbar: {
    flexDirection: 'row',
    gap: 10,
  },

  tool: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 17,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },

  footer: {
    marginTop: 30,
    paddingTop: 23,
    borderTopWidth: 1,
    alignItems: 'center',
  },

  privacy: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  signature: {
    fontFamily: serif,
    fontSize: 20,
    fontStyle: 'italic',
    marginTop: 20,
  },

  edition: {
    fontSize: 8,
    letterSpacing: 1.4,
    marginTop: 10,
    textAlign: 'center',
  },
});