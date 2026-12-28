import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Modal,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { getCategory } from '../constants/categories';

import {
  getTrashNotes,
  formatDateTime,
} from '../utils/helpers';

// KHOI NOTEBOOK - SIGNATURE EDITION
// Component: Trash Screen

const font = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  web: 'Arial, sans-serif',
  default: 'sans-serif',
});

export default function TrashScreen({
  theme,
  notes = [],
  onRestore,
  onDeleteForever,
  onRestoreAll,
  onEmptyTrash,
  onBack,
}) {
  const trash = getTrashNotes(notes);

  const [confirmation, setConfirmation] =
    useState(null);

  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function execute(action, successMessage) {
    if (busy || !action) return;

    setBusy(true);
    setMessage('');

    try {
      await action();

      setMessage(successMessage);
      setConfirmation(null);
    } catch (error) {
      setMessage(
        error?.message || 'Thao tác thất bại.'
      );
      setConfirmation(null);
    } finally {
      setBusy(false);
    }
  }

  function ask(title, description, action, success) {
    setConfirmation({
      title,
      description,
      action,
      success,
    });
  }

  function renderButton(
    label,
    icon,
    action,
    danger = false
  ) {
    return (
      <TouchableOpacity
        disabled={busy || !action}
        activeOpacity={0.75}
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={action}
        style={[
          styles.button,
          {
            backgroundColor: danger
              ? theme.dangerSoft
              : theme.primarySoft,

            opacity: busy || !action ? 0.5 : 1,
          },
        ]}
      >
        <Ionicons
          name={icon}
          size={17}
          color={
            danger ? theme.danger : theme.primary
          }
        />

        <Text
          style={[
            styles.buttonText,
            {
              color: danger
                ? theme.danger
                : theme.primary,
            },
          ]}
        >
          {label}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>

      {/* HEADER */}

      <View style={styles.header}>
        {onBack && (
          <TouchableOpacity
            onPress={onBack}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back-outline"
              size={23}
              color={theme.primary}
            />
          </TouchableOpacity>
        )}

        <View style={styles.headerInfo}>
          <Text
            style={[
              styles.eyebrow,
              { color: theme.textSecondary },
            ]}
          >
            DELETED PAGES / ARCHIVE
          </Text>

          <Text
            style={[
              styles.heading,
              { color: theme.text },
            ]}
          >
            Thùng rác
          </Text>

          <Text
            style={[
              styles.description,
              { color: theme.textSecondary },
            ]}
          >
            {trash.length} trang viết đã xóa
          </Text>
        </View>

        <Ionicons
          name="trash-outline"
          size={32}
          color={theme.danger}
        />
      </View>

      {/* INFORMATION */}

      <View
        style={[
          styles.infoBox,
          {
            backgroundColor: theme.primarySoft,
            borderLeftColor: theme.primary,
          },
        ]}
      >
        <Ionicons
          name="information-circle-outline"
          size={21}
          color={theme.primary}
        />

        <Text
          style={[
            styles.infoText,
            { color: theme.primary },
          ]}
        >
          Ghi chú trong thùng rác có thể được
          khôi phục. Sau khi xóa vĩnh viễn,
          ghi chú chỉ có thể lấy lại nếu còn
          trong bản sao lưu.
        </Text>
      </View>

      {!!message && (
        <Text
          style={[
            styles.message,
            { color: theme.text },
          ]}
        >
          {message}
        </Text>
      )}

      {busy && (
        <ActivityIndicator
          color={theme.primary}
          style={{ marginVertical: 12 }}
        />
      )}

      {/* EMPTY STATE */}

      {trash.length === 0 ? (
        <View
          style={[
            styles.empty,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
            },
          ]}
        >
          <Ionicons
            name="file-tray-outline"
            size={65}
            color={theme.textSecondary}
          />

          <Text
            style={[
              styles.emptyTitle,
              { color: theme.text },
            ]}
          >
            Thùng rác đang trống
          </Text>

          <Text
            style={[
              styles.emptyText,
              { color: theme.textSecondary },
            ]}
          >
            Những trang viết đã xóa sẽ xuất hiện
            tại đây.
          </Text>
        </View>
      ) : (
        <>
          {/* BULK ACTIONS */}

          <View style={styles.actionRow}>
            {renderButton(
              'Khôi phục tất cả',
              'refresh-outline',
              onRestoreAll
                ? () => execute(
                    onRestoreAll,
                    'Đã khôi phục tất cả ghi chú.'
                  )
                : null
            )}

            {renderButton(
              'Dọn thùng rác',
              'trash-bin-outline',
              onEmptyTrash
                ? () => ask(
                    'Dọn sạch thùng rác?',
                    'Tất cả ghi chú trong thùng rác sẽ bị xóa vĩnh viễn.',
                    onEmptyTrash,
                    'Đã dọn sạch thùng rác.'
                  )
                : null,
              true
            )}
          </View>

          {/* DELETED NOTES */}

          {trash.map((note) => {
            const category =
              getCategory(note.category);

            return (
              <View
                key={note.id}
                style={[
                  styles.card,
                  {
                    backgroundColor: theme.surface,
                    borderColor: theme.border,
                  },
                ]}
              >
                <View style={styles.cardHeader}>
                  <Ionicons
                    name={category.icon}
                    size={19}
                    color={category.color}
                  />

                  <Text
                    style={[
                      styles.category,
                      { color: theme.textSecondary },
                    ]}
                  >
                    {category.name}
                  </Text>

                  <View style={{ flex: 1 }} />

                  <Ionicons
                    name="archive-outline"
                    size={17}
                    color={theme.textSecondary}
                  />
                </View>

                <Text
                  style={[
                    styles.title,
                    { color: theme.text },
                  ]}
                >
                  {note.title}
                </Text>

                <Text
                  numberOfLines={3}
                  style={[
                    styles.content,
                    { color: theme.textSecondary },
                  ]}
                >
                  {note.content || 'Không có nội dung.'}
                </Text>

                <Text
                  style={[
                    styles.date,
                    { color: theme.textSecondary },
                  ]}
                >
                  Đã xóa: {formatDateTime(note.deletedAt)}
                </Text>

                <View
                  style={[
                    styles.divider,
                    { backgroundColor: theme.border },
                  ]}
                />

                <View style={styles.actionRow}>
                  {renderButton(
                    'Khôi phục',
                    'arrow-undo-outline',
                    onRestore
                      ? () => execute(
                          () => onRestore(note),
                          'Đã khôi phục ghi chú.'
                        )
                      : null
                  )}

                  {renderButton(
                    'Xóa vĩnh viễn',
                    'trash-outline',
                    onDeleteForever
                      ? () => ask(
                          'Xóa vĩnh viễn?',
                          `Bạn có muốn xóa ghi chú "${note.title}" không?`,
                          () => onDeleteForever(note),
                          'Đã xóa vĩnh viễn ghi chú.'
                        )
                      : null,
                    true
                  )}
                </View>
              </View>
            );
          })}
        </>
      )}

      {/* CONFIRMATION MODAL */}

      <Modal
        visible={!!confirmation}
        transparent
        animationType="fade"
        onRequestClose={() => {
          if (!busy) setConfirmation(null);
        }}
      >
        <View style={styles.overlay}>
          <View
            style={[
              styles.dialog,
              { backgroundColor: theme.surface },
            ]}
          >
            <Ionicons
              name="warning-outline"
              size={38}
              color={theme.danger}
            />

            <Text
              style={[
                styles.dialogTitle,
                { color: theme.text },
              ]}
            >
              {confirmation?.title}
            </Text>

            <Text
              style={[
                styles.description,
                { color: theme.textSecondary },
              ]}
            >
              {confirmation?.description}
            </Text>

            <View style={styles.actionRow}>
              {renderButton(
                'Hủy',
                'close-outline',
                () => setConfirmation(null)
              )}

              {renderButton(
                'Xác nhận xóa',
                'trash-outline',
                () => execute(
                  confirmation?.action,
                  confirmation?.success
                ),
                true
              )}
            </View>
          </View>
        </View>
      </Modal>

      <Text
        style={[
          styles.signature,
          { color: theme.textSecondary },
        ]}
      >
        Nothing is forgotten until you let it go.
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: 12,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },

  headerInfo: {
    flex: 1,
  },

  backButton: {
    padding: 7,
  },

  eyebrow: {
    fontFamily: font,
    fontSize: 9,
    lineHeight: 17,
    letterSpacing: 1.2,
  },

  heading: {
    fontFamily: font,
    fontSize: 27,
    lineHeight: 39,
    fontWeight: '700',
  },

  description: {
    fontFamily: font,
    fontSize: 12,
    lineHeight: 21,
  },

  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    borderLeftWidth: 3,
    borderRadius: 5,
    padding: 13,
    marginBottom: 17,
  },

  infoText: {
    flex: 1,
    fontFamily: font,
    fontSize: 12,
    lineHeight: 21,
  },

  message: {
    fontFamily: font,
    fontSize: 12,
    lineHeight: 21,
    marginBottom: 12,
  },

  empty: {
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    padding: 35,
    gap: 12,
  },

  emptyTitle: {
    fontFamily: font,
    fontSize: 18,
    lineHeight: 29,
    fontWeight: '700',
  },

  emptyText: {
    fontFamily: font,
    fontSize: 12,
    lineHeight: 21,
    textAlign: 'center',
  },

  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 8,
  },

  button: {
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 5,
    gap: 6,
  },

  buttonText: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 19,
    fontWeight: '600',
  },

  card: {
    borderWidth: 1,
    borderRadius: 7,
    padding: 15,
    marginTop: 12,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  category: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 19,
  },

  title: {
    fontFamily: font,
    fontSize: 18,
    lineHeight: 29,
    fontWeight: '700',
    marginTop: 10,
  },

  content: {
    fontFamily: font,
    fontSize: 13,
    lineHeight: 23,
    marginTop: 5,
  },

  date: {
    fontFamily: font,
    fontSize: 10,
    lineHeight: 18,
    marginTop: 12,
  },

  divider: {
    height: 1,
    marginVertical: 10,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  dialog: {
    width: '100%',
    maxWidth: 420,
    borderRadius: 9,
    padding: 22,
    gap: 12,
  },

  dialogTitle: {
    fontFamily: font,
    fontSize: 21,
    lineHeight: 32,
    fontWeight: '700',
  },

  signature: {
    fontFamily: font,
    fontSize: 11,
    lineHeight: 20,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 25,
  },
});