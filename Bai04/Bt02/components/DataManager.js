import React, { useRef, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Modal,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import {
  formatDateTime,
  getActiveNotes,
  getTrashNotes,
} from '../utils/helpers';

import {
  exportNotesJSON,
  storageName,
} from '../services/noteStorage';

const font = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  web: 'Arial, sans-serif',
  default: 'sans-serif',
});

export default function DataManager({
  theme,
  notes = [],
  backupInfo,
  onBackup,
  onRestore,
  onClear,
  onImport,
  onOpenTrash,
  onRefreshBackup,
  loadError = '',
}) {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);
  const [modal, setModal] = useState(null);
  const [json, setJson] = useState('');
  const [mode, setMode] = useState('merge');
  const [replaceConfirm, setReplaceConfirm] = useState(false);

  const guard = useRef(false);

  async function run(action, success, close = true) {
    if (!action || guard.current) return;

    guard.current = true;
    setBusy(true);
    setStatus(null);

    try {
      await action();

      if (close) {
        setModal(null);
        setReplaceConfirm(false);
      }

      if (success) {
        setStatus({
          text: success,
          error: false,
        });
      }
    } catch (e) {
      setStatus({
        text: e?.message || 'Thao tác thất bại.',
        error: true,
      });
    } finally {
      guard.current = false;
      setBusy(false);
    }
  }

  function closeModal() {
    if (guard.current) return;

    setModal(null);
    setReplaceConfirm(false);
    setStatus(null);
  }

  function ask(
    title,
    message,
    action,
    success,
    danger = false
  ) {
    setStatus(null);

    setModal({
      type: 'confirm',
      title,
      message,
      action,
      success,
      danger,
    });
  }

  function openJSON(type) {
    setStatus(null);
    setReplaceConfirm(false);
    setMode('merge');

    try {
      setJson(
        type === 'export'
          ? exportNotesJSON(notes)
          : ''
      );

      setModal({ type });
    } catch (e) {
      setStatus({
        text: e.message,
        error: true,
      });
    }
  }

  function importJSON() {
    if (!json.trim()) {
      setStatus({
        text: 'Vui lòng nhập nội dung JSON.',
        error: true,
      });

      return;
    }

    if (mode === 'replace' && !replaceConfirm) {
      setReplaceConfirm(true);
      return;
    }

    run(
      () => onImport(json, mode),
      'Đã nhập dữ liệu thành công.'
    );
  }

  function action(
    title,
    message,
    icon,
    callback,
    color = theme.primary
  ) {
    return (
      <TouchableOpacity
        accessibilityRole="button"
        disabled={busy || !callback}
        onPress={callback}
        style={[
          styles.action,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
            opacity: callback && !busy ? 1 : 0.5,
          },
        ]}
      >
        <View style={[
          styles.icon,
          { backgroundColor: theme.surfaceSecondary },
        ]}>
          <Ionicons name={icon} size={24} color={color} />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={[styles.label, { color }]}>
            {title}
          </Text>

          <Text style={[
            styles.small,
            { color: theme.textSecondary },
          ]}>
            {message}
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

  const button = (
    label,
    callback,
    primary = false,
    danger = false
  ) => (
    <TouchableOpacity
      accessibilityRole="button"
      disabled={busy || !callback}
      onPress={callback}
      style={[
        styles.button,
        {
          backgroundColor: danger
            ? theme.danger
            : primary
              ? theme.primary
              : theme.surfaceSecondary,
          opacity: busy || !callback ? 0.5 : 1,
        },
      ]}
    >
      <Text style={[
        styles.label,
        {
          color: primary || danger
            ? theme.background
            : theme.text,
        },
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const statusBox = status && (
    <View style={[
      styles.status,
      {
        backgroundColor: status.error
          ? theme.dangerSoft
          : theme.primarySoft,
      },
    ]}>
      <Ionicons
        name={
          status.error
            ? 'alert-circle-outline'
            : 'checkmark-circle-outline'
        }
        size={22}
        color={
          status.error
            ? theme.danger
            : theme.primary
        }
      />

      <Text style={[
        styles.small,
        {
          flex: 1,
          color: status.error
            ? theme.danger
            : theme.primary,
        },
      ]}>
        {status.text}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={[
        styles.heading,
        { color: theme.text },
      ]}>
        Quản lý dữ liệu
      </Text>

      <Text style={[
        styles.small,
        { color: theme.textSecondary },
      ]}>
        Sao lưu, khôi phục và bảo vệ những trang viết của bạn.
      </Text>

      <View style={[
        styles.panel,
        {
          backgroundColor: theme.primarySoft,
          borderColor: theme.primary,
        },
      ]}>
        <View style={styles.row}>
          <Ionicons
            name="server-outline"
            size={30}
            color={theme.primary}
          />

          <View style={{ flex: 1 }}>
            <Text style={[
              styles.label,
              { color: theme.primary },
            ]}>
              notes.json
            </Text>

            <Text style={[
              styles.small,
              { color: theme.primary },
            ]}>
              {storageName}
            </Text>
          </View>
        </View>

        <View style={[
          styles.row,
          { flexWrap: 'wrap', marginTop: 14 },
        ]}>
          {[
            {
              label: 'Đang sử dụng',
              value: loadError
                ? '—'
                : getActiveNotes(notes).length,
            },
            {
              label: 'Thùng rác',
              value: loadError
                ? '—'
                : getTrashNotes(notes).length,
            },
            {
              label: 'Đã sao lưu',
              value: backupInfo?.count ?? '—',
            },
          ].map(item => (
            <View
              key={item.label}
              style={{ flexGrow: 1, flexBasis: 70 }}
            >
              <Text style={[
                styles.number,
                { color: theme.primary },
              ]}>
                {item.value}
              </Text>

              <Text style={[
                styles.small,
                { color: theme.primary },
              ]}>
                {item.label}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={[
        styles.panel,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
        },
      ]}>
        <View style={styles.row}>
          <Ionicons
            name="archive-outline"
            size={25}
            color={theme.primary}
          />

          <View style={{ flex: 1 }}>
            <Text style={[
              styles.label,
              { color: theme.text },
            ]}>
              notes_backup.json
            </Text>

            <Text style={[
              styles.small,
              { color: theme.textSecondary },
            ]}>
              {backupInfo
                ? 'Lần cuối: ' +
                  formatDateTime(backupInfo.backupAt)
                : 'Chưa có bản sao lưu hợp lệ'}
            </Text>

            {backupInfo && (
              <Text style={[
                styles.small,
                { color: theme.textSecondary },
              ]}>
                {backupInfo.activeCount ?? backupInfo.count} đang dùng · {backupInfo.trashCount ?? 0} trong thùng rác
              </Text>
            )}
          </View>

          <TouchableOpacity
            disabled={busy || !onRefreshBackup}
            accessibilityLabel="Cập nhật thông tin sao lưu"
            onPress={() => run(onRefreshBackup)}
            style={{ padding: 8 }}
          >
            <Ionicons
              name="refresh-outline"
              size={22}
              color={theme.primary}
            />
          </TouchableOpacity>
        </View>
      </View>

      <Text style={[
        styles.section,
        { color: theme.text },
      ]}>
        Sao lưu và khôi phục
      </Text>

      {action(
        'Sao lưu sổ tay',
        'Lưu cả ghi chú và thùng rác.',
        'cloud-upload-outline',
        onBackup && !loadError
          ? () => ask(
              'Sao lưu dữ liệu?',
              'Bản sao lưu trước đó sẽ được thay thế bằng dữ liệu hiện tại.',
              onBackup,
              'Sao lưu thành công.'
            )
          : null,
        theme.success
      )}

      {action(
        'Khôi phục dữ liệu',
        'Thay dữ liệu hiện tại bằng bản sao lưu.',
        'cloud-download-outline',
        onRestore && backupInfo
          ? () => ask(
              'Khôi phục bản sao lưu?',
              'Dữ liệu hiện tại sẽ bị thay thế.',
              onRestore,
              'Khôi phục dữ liệu thành công.'
            )
          : null
      )}

      <Text style={[
        styles.section,
        { color: theme.text },
      ]}>
        Nhập và xuất JSON
      </Text>

      {action(
        'Xuất dữ liệu JSON',
        'Xem và sao chép văn bản JSON.',
        'document-text-outline',
        !loadError
          ? () => openJSON('export')
          : null
      )}

      {action(
        'Nhập dữ liệu JSON',
        'Dán JSON để gộp hoặc thay thế ghi chú.',
        'download-outline',
        onImport
          ? () => openJSON('import')
          : null
      )}

      <Text style={[
        styles.section,
        { color: theme.text },
      ]}>
        Quản lý ghi chú
      </Text>

      {action(
        'Thùng rác',
        'Xem và khôi phục từng trang đã xóa.',
        'trash-bin-outline',
        onOpenTrash
      )}

      {action(
        'Xóa toàn bộ dữ liệu',
        'Xóa ghi chú và thùng rác, không xóa bản sao lưu.',
        'trash-outline',
        onClear
          ? () => ask(
              'Xóa toàn bộ dữ liệu?',
              'Ghi chú và thùng rác sẽ bị xóa khỏi dữ liệu chính. Bản sao lưu vẫn giữ nguyên.',
              onClear,
              'Đã xóa toàn bộ dữ liệu.',
              true
            )
          : null,
        theme.danger
      )}

      {busy && (
        <ActivityIndicator
          color={theme.primary}
          style={{ marginVertical: 12 }}
        />
      )}

      {!modal && statusBox}

      <Modal
        visible={!!modal}
        transparent
        animationType="fade"
        onRequestClose={closeModal}
      >
        <KeyboardAvoidingView
          style={styles.overlay}
          behavior={
            Platform.OS === 'ios'
              ? 'padding'
              : undefined
          }
        >
          <View style={[
            styles.dialog,
            { backgroundColor: theme.surface },
          ]}>
            <ScrollView
              keyboardShouldPersistTaps="handled"
              style={{ flexShrink: 1 }}
            >
              <Text style={[
                styles.heading,
                { color: theme.text },
              ]}>
                {modal?.type === 'confirm'
                  ? modal.title
                  : modal?.type === 'export'
                    ? 'Xuất dữ liệu JSON'
                    : 'Nhập dữ liệu JSON'}
              </Text>

              {modal?.type === 'confirm' ? (
                <>
                  <Text style={[
                    styles.small,
                    {
                      color: theme.textSecondary,
                      marginVertical: 10,
                    },
                  ]}>
                    {modal.message}
                  </Text>

                  {statusBox}

                  <View style={styles.buttonRow}>
                    {button('Hủy', closeModal)}

                    {button(
                      'Xác nhận',
                      () => run(
                        modal.action,
                        modal.success
                      ),
                      true,
                      modal.danger
                    )}
                  </View>
                </>
              ) : (
                <>
                  <Text style={[
                    styles.small,
                    { color: theme.textSecondary },
                  ]}>
                    {modal?.type === 'export'
                      ? 'Chọn toàn bộ văn bản và sao chép.'
                      : 'Dán nội dung JSON của sổ tay.'}
                  </Text>

                  {modal?.type === 'export' ? (
                    <ScrollView
                      nestedScrollEnabled
                      style={[
                        styles.json,
                        {
                          backgroundColor: theme.input,
                          borderColor: theme.border,
                        },
                      ]}
                    >
                      <Text
                        selectable
                        style={[
                          styles.small,
                          { color: theme.text },
                        ]}
                      >
                        {json}
                      </Text>
                    </ScrollView>
                  ) : (
                    <TextInput
                      value={json}
                      onChangeText={v => {
                        setJson(v);
                        setReplaceConfirm(false);
                      }}
                      multiline
                      editable={!busy}
                      autoCorrect={false}
                      autoCapitalize="none"
                      textAlignVertical="top"
                      style={[
                        styles.json,
                        {
                          backgroundColor: theme.input,
                          color: theme.text,
                          borderColor: theme.border,
                        },
                      ]}
                    />
                  )}

                  {modal?.type === 'import' && (
                    <>
                      <View style={styles.buttonRow}>
                        {button(
                          'Gộp dữ liệu',
                          () => {
                            setMode('merge');
                            setReplaceConfirm(false);
                          },
                          mode === 'merge'
                        )}

                        {button(
                          'Thay thế',
                          () => {
                            setMode('replace');
                            setReplaceConfirm(false);
                          },
                          mode === 'replace'
                        )}
                      </View>

                      {!!loadError && mode === 'merge' && (
                        <Text style={[
                          styles.small,
                          { color: theme.danger },
                        ]}>
                          Dữ liệu chính lỗi: hãy chọn Thay thế nếu đã có JSON hợp lệ.
                        </Text>
                      )}

                      {replaceConfirm && (
                        <Text style={[
                          styles.small,
                          {
                            color: theme.danger,
                            marginTop: 10,
                          },
                        ]}>
                          Xác nhận thay toàn bộ ghi chú và thùng rác bằng JSON vừa nhập?
                        </Text>
                      )}
                    </>
                  )}

                  {statusBox}

                  <View style={styles.buttonRow}>
                    {button('Đóng', closeModal)}

                    {modal?.type === 'import' &&
                      button(
                        replaceConfirm
                          ? 'Xác nhận thay thế'
                          : 'Nhập dữ liệu',
                        importJSON,
                        true,
                        replaceConfirm
                      )}
                  </View>
                </>
              )}

              {busy && (
                <ActivityIndicator
                  color={theme.primary}
                  style={{ marginTop: 10 }}
                />
              )}
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
  },

  heading: {
    fontFamily: font,
    fontSize: 25,
    lineHeight: 36,
    fontWeight: '700',
  },

  small: {
    fontFamily: font,
    fontSize: 12,
    lineHeight: 21,
  },

  label: {
    fontFamily: font,
    fontSize: 14,
    lineHeight: 23,
    fontWeight: '700',
  },

  number: {
    fontFamily: font,
    fontSize: 27,
    lineHeight: 37,
    fontWeight: '700',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  panel: {
    borderWidth: 1,
    borderRadius: 7,
    marginTop: 14,
    padding: 15,
  },

  section: {
    fontFamily: font,
    fontSize: 18,
    lineHeight: 29,
    fontWeight: '700',
    marginTop: 24,
    marginBottom: 9,
  },

  action: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 7,
    padding: 13,
    gap: 11,
    marginBottom: 10,
  },

  icon: {
    width: 44,
    height: 44,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },

  status: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 8,
    borderRadius: 5,
    marginTop: 12,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },

  dialog: {
    width: '100%',
    maxWidth: 560,
    maxHeight: '90%',
    borderRadius: 9,
    padding: 17,
  },

  json: {
    height: 240,
    borderWidth: 1,
    borderRadius: 5,
    padding: 11,
    fontFamily: font,
    fontSize: 12,
    lineHeight: 20,
    marginVertical: 13,
  },

  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },

  button: {
    flexGrow: 1,
    minHeight: 44,
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});