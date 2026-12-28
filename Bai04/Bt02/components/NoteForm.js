import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Modal,
  ScrollView,
  KeyboardAvoidingView,
  Switch,
  ActivityIndicator,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import SpiralBinding from './SpiralBinding';
import PaperColorPicker from './PaperColorPicker';

import { CATEGORIES } from '../constants/categories';
import { getPaperStyle } from '../constants/paperColors';
import { countWords } from '../utils/helpers';

// ==========================================
// KHOI NOTEBOOK V2.0 — NOTE FORM
// SIGNATURE EDITION
// Lê Ngọc Khôi — CDCNTT18B16
// ==========================================

const font = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  web: 'Arial, sans-serif',
  default: 'sans-serif',
});

const MAX_TITLE = 120;
const MAX_CONTENT = 20000;

export default function NoteForm({
  visible = true,
  note = null,
  theme,
  darkMode = false,
  fontSize = 16,
  defaultPaperColor = 'default',
  showLines = true,
  autoSaveDraft = true,
  draft = null,
  onDraftChange,
  onSave,
  onClose,
}) {
  // ==========================================
  // KHỞI TẠO DỮ LIỆU
  // ==========================================

  const source =
    draft &&
    (draft.noteId || null) ===
      (note?.id || null)
      ? { ...note, ...draft }
      : note;

  const initial = useRef({
    title: source?.title || '',
    content: source?.content || '',
    category: source?.category || 'personal',

    paperColor:
      source?.paperColor ||
      defaultPaperColor,

    pinned: source?.pinned === true,
  });

  const [values, setValues] = useState(
    initial.current
  );

  const [saving, setSaving] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState('');
  const [draftError, setDraftError] = useState('');

  const guard = useRef(false);
  const timer = useRef(null);
  const changedOnce = useRef(false);
  const callback = useRef(onDraftChange);

  callback.current = onDraftChange;

  // Kiểm tra nội dung đã thay đổi

  const modified =
    JSON.stringify(values) !==
    JSON.stringify(initial.current);

  // ==========================================
  // USEMEMO — SỬA CẢNH BÁO REACT HOOK
  // ==========================================

  const data = useMemo(
    () => ({
      noteId: note?.id || null,
      ...values,
    }),
    [note?.id, values]
  );

  // ==========================================
  // MÀU GIẤY VÀ TYPOGRAPHY
  // ==========================================

  const paper = getPaperStyle(
    values.paperColor,
    darkMode
  );

  const ink = darkMode
    ? '#F1F1F1'
    : '#283B50';

  const contrast = darkMode
    ? '#BFC6D0'
    : '#586574';

  const lineHeight = fontSize + 12;

  function change(key, value) {
    setValues((previous) => ({
      ...previous,
      [key]: value,
    }));

    setError('');
  }

  // ==========================================
  // TỰ ĐỘNG LƯU BẢN NHÁP
  // ==========================================

  useEffect(() => {
    clearTimeout(timer.current);

    if (modified) {
      changedOnce.current = true;
    }

    if (
      !visible ||
      !autoSaveDraft ||
      saving ||
      !changedOnce.current
    ) {
      return;
    }

    const nextDraft =
      modified || draft
        ? data
        : null;

    timer.current = setTimeout(() => {
      if (guard.current) return;

      Promise.resolve()
        .then(() =>
          callback.current?.(nextDraft)
        )
        .then(() => {
          setDraftError('');
        })
        .catch((e) => {
          setDraftError(
            e.message ||
              'Không thể tự động lưu bản nháp.'
          );
        });
    }, 700);

    return () => {
      clearTimeout(timer.current);
    };
  }, [
    data,
    draft,
    modified,
    visible,
    autoSaveDraft,
    saving,
  ]);

  // ==========================================
  // XỬ LÝ LƯU VÀ ĐÓNG FORM
  // ==========================================

  async function finish(action) {
    if (guard.current) return;

    guard.current = true;

    clearTimeout(timer.current);

    setSaving(true);
    setError('');

    try {
      await action();
    } catch (e) {
      setError(
        e.message ||
          'Không thể hoàn thành thao tác.'
      );
    } finally {
      guard.current = false;
      setSaving(false);
    }
  }

  function save() {
    if (!values.title.trim()) {
      setError(
        'Vui lòng nhập tiêu đề ghi chú.'
      );

      return;
    }

    return finish(() =>
      onSave({
        ...values,

        title: values.title
          .trim()
          .normalize('NFC'),

        content: values.content
          .trim()
          .normalize('NFC'),
      })
    );
  }

  function close() {
    if (guard.current) return;

    if (modified) {
      setConfirm(true);
    } else {
      finish(() =>
        onClose({
          keepDraft: !!draft,
          values: data,
        })
      );
    }
  }

  // ==========================================
  // STYLE ĐỘNG
  // ==========================================

  const inputStyle = {
    color: ink,
    fontFamily: font,
  };

  const buttonTextColor = theme.background;

  // ==========================================
  // COMPONENT NÚT
  // ==========================================

  const button = (
    label,
    handler,
    primary = false,
    danger = false
  ) => (
    <TouchableOpacity
      accessibilityRole="button"
      disabled={saving}
      onPress={handler}
      style={[
        styles.button,
        {
          backgroundColor: primary
            ? theme.primary
            : theme.surfaceSecondary,

          opacity: saving ? 0.6 : 1,
        },
      ]}
    >
      <Text
        style={[
          styles.buttonText,
          {
            color: primary
              ? buttonTextColor
              : danger
              ? theme.danger
              : theme.text,
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  // ==========================================
  // GIAO DIỆN NOTE FORM
  // ==========================================

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={close}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }
      >
        <View
          style={[
            styles.sheet,
            {
              backgroundColor:
                paper.backgroundColor,

              borderColor: theme.border,
            },
          ]}
        >
          {/* Gáy lò xo */}

          <SpiralBinding
            theme={{
              ...theme,
              cover: paper.backgroundColor,
            }}
            count={9}
          />

          {/* Header */}

          <View
            style={[
              styles.header,
              {
                borderBottomColor:
                  paper.lineColor,
              },
            ]}
          >
            <View style={{ flex: 1 }}>
              <Text
                style={[
                  styles.heading,
                  { color: ink },
                ]}
              >
                {note
                  ? 'Chỉnh sửa trang viết'
                  : 'Trang viết mới'}
              </Text>

              <Text
                style={[
                  styles.small,
                  { color: contrast },
                ]}
              >
                {note
                  ? 'Mã: ' + note.id
                  : 'Khoi Notebook · Signature Edition'}
              </Text>
            </View>

            <TouchableOpacity
              accessibilityLabel="Đóng trình soạn thảo"
              disabled={saving}
              onPress={close}
              style={{ padding: 10 }}
            >
              <Ionicons
                name="close-outline"
                size={26}
                color={ink}
              />
            </TouchableOpacity>
          </View>

          {/* Thông báo lỗi */}

          {!!error && (
            <Text
              accessibilityRole="alert"
              style={[
                styles.status,
                {
                  color: theme.danger,
                  backgroundColor: theme.dangerSoft,
                },
              ]}
            >
              {error}
            </Text>
          )}

          {!!draftError && (
            <Text
              style={[
                styles.status,
                {
                  color: theme.danger,
                },
              ]}
            >
              {draftError}
            </Text>
          )}

          {/* Xác nhận trước khi đóng */}

          {confirm ? (
            <View
              style={[
                styles.confirm,
                {
                  backgroundColor: theme.surface,
                },
              ]}
            >
              <Text
                style={[
                  styles.heading,
                  {
                    color: theme.text,
                  },
                ]}
              >
                Bạn chưa lưu thay đổi
              </Text>

              <Text
                style={[
                  styles.small,
                  {
                    color: theme.textSecondary,
                  },
                ]}
              >
                Bạn muốn tiếp tục viết, giữ bản nháp
                hay bỏ nội dung chưa lưu?
              </Text>

              <View style={styles.actions}>
                {button(
                  'Viết tiếp',
                  () => setConfirm(false)
                )}

                {button(
                  'Giữ bản nháp',
                  () =>
                    finish(() =>
                      onClose({
                        keepDraft: true,
                        values: data,
                      })
                    ),
                  true
                )}

                {button(
                  'Bỏ thay đổi',
                  () =>
                    finish(() =>
                      onClose({
                        keepDraft: false,
                        values: data,
                      })
                    ),
                  false,
                  true
                )}
              </View>
            </View>
          ) : (
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.body}
              keyboardShouldPersistTaps="handled"
            >
              {/* Tiêu đề ghi chú */}

              <Text
                style={[
                  styles.label,
                  { color: ink },
                ]}
              >
                Tiêu đề
              </Text>

              <TextInput
                accessibilityLabel="Tiêu đề ghi chú"
                value={values.title}
                onChangeText={(value) =>
                  change('title', value)
                }
                editable={!saving}
                maxLength={MAX_TITLE}
                multiline
                placeholder="Đặt tên cho trang viết..."
                placeholderTextColor={contrast}
                style={[
                  styles.titleInput,
                  inputStyle,
                  {
                    borderColor: paper.lineColor,
                  },
                ]}
              />

              <Text
                style={[
                  styles.small,
                  {
                    color: contrast,
                    textAlign: 'right',
                  },
                ]}
              >
                {values.title.length}/{MAX_TITLE}
              </Text>

              {/* Danh mục */}

              <Text
                style={[
                  styles.label,
                  {
                    color: ink,
                    marginTop: 16,
                  },
                ]}
              >
                Danh mục
              </Text>

              <View style={styles.categories}>
                {CATEGORIES.map((item) => {
                  const active =
                    values.category === item.id;

                  return (
                    <TouchableOpacity
                      key={item.id}
                      disabled={saving}
                      accessibilityRole="button"
                      accessibilityState={{
                        selected: active,
                      }}
                      onPress={() =>
                        change('category', item.id)
                      }
                      style={[
                        styles.chip,
                        {
                          backgroundColor: darkMode
                            ? theme.surfaceSecondary
                            : item.background,

                          borderColor: active
                            ? theme.primary
                            : 'transparent',
                        },
                      ]}
                    >
                      <Ionicons
                        name={
                          active
                            ? 'checkmark-circle'
                            : item.icon
                        }
                        color={
                          darkMode
                            ? theme.text
                            : item.color
                        }
                        size={16}
                      />

                      <Text
                        style={[
                          styles.small,
                          {
                            color: darkMode
                              ? theme.text
                              : item.color,

                            fontWeight: '600',
                          },
                        ]}
                      >
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Chọn màu giấy */}

              <PaperColorPicker
                theme={theme}
                value={values.paperColor}
                darkMode={darkMode}
                onChange={(value) =>
                  !saving &&
                  change('paperColor', value)
                }
              />

              {/* Nội dung ghi chú */}

              <Text
                style={[
                  styles.label,
                  {
                    color: ink,
                  },
                ]}
              >
                Nội dung ghi chú
              </Text>

              <View
                style={[
                  styles.editor,
                  {
                    borderColor: paper.lineColor,
                  },
                ]}
              >
                {/* Các đường kẻ của trang giấy */}

                {showLines && (
                  <View
                    pointerEvents="none"
                    style={[
                      StyleSheet.absoluteFillObject,
                      {
                        overflow: 'hidden',
                      },
                    ]}
                  >
                    {Array.from(
                      {
                        length: Math.ceil(
                          240 / lineHeight
                        ),
                      },
                      (_, index) => (
                        <View
                          key={index}
                          style={{
                            height: lineHeight,

                            borderBottomWidth: 1,

                            borderBottomColor:
                              paper.lineColor,
                          }}
                        />
                      )
                    )}

                    <View
                      style={[
                        styles.redMargin,
                        {
                          backgroundColor:
                            theme.marginLine,
                        },
                      ]}
                    />
                  </View>
                )}

                <TextInput
                  accessibilityLabel="Nội dung ghi chú"
                  value={values.content}
                  onChangeText={(value) =>
                    change('content', value)
                  }
                  editable={!saving}
                  multiline
                  maxLength={MAX_CONTENT}
                  scrollEnabled
                  textAlignVertical="top"
                  placeholder="Hôm nay, tôi muốn viết về..."
                  placeholderTextColor={contrast}
                  style={[
                    styles.contentInput,
                    inputStyle,
                    {
                      fontSize,
                      lineHeight,
                      paddingLeft:
                        showLines ? 27 : 12,
                    },
                  ]}
                />
              </View>

              {/* Đếm từ và ký tự */}

              <Text
                style={[
                  styles.small,
                  {
                    color: contrast,
                    marginTop: 8,
                  },
                ]}
              >
                {countWords(values.content)} từ
                {' · '}
                {values.content.length}/{MAX_CONTENT}
                {' ký tự'}
              </Text>

              {/* Ghim ghi chú */}

              <View
                style={[
                  styles.pin,
                  {
                    backgroundColor: theme.primarySoft,
                  },
                ]}
              >
                <Ionicons
                  name={
                    values.pinned
                      ? 'pin'
                      : 'pin-outline'
                  }
                  size={22}
                  color={theme.primary}
                />

                <Text
                  style={[
                    styles.label,
                    {
                      flex: 1,
                      color: theme.primary,
                      marginBottom: 0,
                    },
                  ]}
                >
                  Ghim ghi chú
                </Text>

                <Switch
                  accessibilityLabel="Ghim ghi chú"
                  value={values.pinned}
                  disabled={saving}
                  onValueChange={(value) =>
                    change('pinned', value)
                  }
                  trackColor={{
                    false: theme.border,
                    true: theme.primary,
                  }}
                  thumbColor="#FFFFFF"
                />
              </View>
            </ScrollView>
          )}

          {/* Footer */}

          <View
            style={[
              styles.footer,
              {
                borderTopColor: paper.lineColor,
              },
            ]}
          >
            {saving && (
              <ActivityIndicator
                color={theme.primary}
              />
            )}

            {button('Đóng', close)}

            {button(
              note
                ? 'Lưu thay đổi'
                : 'Lưu trang viết',
              save,
              true
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// ==========================================
// STYLES — DIGITAL PAPER EDITION
// ==========================================

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.48)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },

  sheet: {
    width: '100%',
    maxWidth: 620,
    maxHeight: '94%',
    borderWidth: 1,
    borderRadius: 10,
    overflow: 'hidden',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    gap: 8,
  },

  heading: {
    fontFamily: font,
    fontSize: 21,
    lineHeight: 31,
    fontWeight: '700',
  },

  small: {
    fontFamily: font,
    fontSize: 12,
    lineHeight: 20,
  },

  scroll: {
    flexShrink: 1,
  },

  body: {
    padding: 15,
    paddingBottom: 24,
  },

  label: {
    fontFamily: font,
    fontSize: 14,
    lineHeight: 23,
    fontWeight: '700',
    marginBottom: 8,
  },

  titleInput: {
    borderWidth: 1,
    borderRadius: 5,
    minHeight: 50,
    padding: 12,
    fontSize: 16,
    lineHeight: 26,
  },

  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },

  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 5,
    padding: 9,
    gap: 5,
  },

  editor: {
    position: 'relative',
    borderWidth: 1,
    borderRadius: 5,
    overflow: 'hidden',
  },

  redMargin: {
    position: 'absolute',
    left: 18,
    top: 0,
    bottom: 0,
    width: 1,
  },

  contentInput: {
    height: 240,
    paddingTop: 4,
    paddingRight: 12,
    paddingBottom: 8,
    backgroundColor: 'transparent',
  },

  pin: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 5,
    gap: 9,
    marginTop: 18,
  },

  footer: {
    flexDirection: 'row',
    padding: 12,
    borderTopWidth: 1,
    gap: 8,
    alignItems: 'center',
  },

  button: {
    flexGrow: 1,
    minHeight: 44,
    borderRadius: 5,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    fontFamily: font,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: '700',
    textAlign: 'center',
  },

  status: {
    fontFamily: font,
    fontSize: 12,
    lineHeight: 21,
    paddingHorizontal: 15,
    paddingVertical: 9,
  },

  confirm: {
    padding: 16,
    gap: 12,
  },

  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});