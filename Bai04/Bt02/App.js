import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from 'react';

import {
  View,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
  Modal,
  Platform,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import { Ionicons } from '@expo/vector-icons';

import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import SortMenu from './components/SortMenu';
import NoteCard from './components/NoteCard';
import NoteForm from './components/NoteForm';
import EmptyState from './components/EmptyState';
import Statistics from './components/Statistics';
import DataManager from './components/DataManager';
import Settings from './components/Settings';
import TrashScreen from './components/TrashScreen';
import BottomNavigation from './components/BottomNavigation';
import SpiralBinding from './components/SpiralBinding';
import LinedPaper from './components/LinedPaper';

import {
  lightTheme,
  darkTheme,
} from './constants/theme';

import {
  createNote,
  updateNote,
  duplicateNote,
  moveToTrash,
  restoreFromTrash,
  getActiveNotes,
  searchNotes,
  sortNotes,
  getNoteStatistics,
} from './utils/helpers';

import {
  loadNotes,
  saveNotes,
  backupNotes,
  restoreNotes,
  getBackupInfo,
  clearNotes,
  importNotesJSON,
  readLegacyWebNotes,
} from './services/noteStorage';

import {
  DEFAULT_SETTINGS,
  loadSettings,
  saveSettings,
  resetSettings,
  loadDraft,
  saveDraft,
  clearDraft,
} from './services/settingsStorage';

// ==========================================
// KHOI NOTEBOOK V2.0 — SIGNATURE EDITION
// Sinh viên: Lê Ngọc Khôi
// MSSV: CDCNTT18B16
// Bài 4 - Bài tập 2: My Notebook
// ==========================================

const font = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  web: 'Arial, sans-serif',
  default: 'sans-serif',
});

function NotebookApp() {
  const [notes, setNotes] = useState([]);

  const [settings, setSettings] = useState({
    ...DEFAULT_SETTINGS,
  });

  const [draft, setDraft] = useState(null);
  const [backupInfo, setBackupInfo] = useState(null);
  const [legacyNotes, setLegacyNotes] = useState([]);

  const [tab, setTab] = useState('home');
  const [trashFrom, setTrashFrom] = useState('settings');

  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('all');

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const [loadError, setLoadError] = useState('');
  const [dialog, setDialog] = useState(null);
  const [notice, setNotice] = useState('');
  const [form, setForm] = useState(null);

  const lock = useRef(false);
  const notesRef = useRef([]);
  const settingsRef = useRef({ ...DEFAULT_SETTINGS });
  const draftRef = useRef(null);
  const errorRef = useRef('');
  const sessionRef = useRef(null);
  const nextSession = useRef(0);
  const draftRevision = useRef(0);

  // ==========================================
  // THEME VÀ DANH SÁCH GHI CHÚ
  // ==========================================

  const theme = settings.darkMode
    ? darkTheme
    : lightTheme;

  const active = useMemo(
    () => getActiveNotes(notes),
    [notes]
  );

  const stats = useMemo(
    () => getNoteStatistics(notes),
    [notes]
  );

  const filteredNotes = useMemo(() => {
    const matches = searchNotes(
      active,
      keyword
    ).filter(
      (note) =>
        category === 'all' ||
        note.category === category
    );

    const sorted = sortNotes(
      matches,
      settings.sortBy
    );

    return [
      ...sorted.filter((note) => note.pinned),
      ...sorted.filter((note) => !note.pinned),
    ];
  }, [
    active,
    keyword,
    category,
    settings.sortBy,
  ]);

  const legacyMissing = legacyNotes.filter(
    (note) =>
      !notes.some(
        (current) => current.id === note.id
      )
  );

  // ==========================================
  // CẬP NHẬT STATE — ĐÃ SỬA REACT HOOK
  // ==========================================

  const publishNotes = useCallback((value) => {
    notesRef.current = value;
    setNotes(value);
  }, []);

  const publishSettings = useCallback((value) => {
    settingsRef.current = value;
    setSettings(value);
  }, []);

  const publishDraft = useCallback((value) => {
    draftRef.current = value;
    setDraft(value);
  }, []);

  const publishError = useCallback((value) => {
    errorRef.current = value;
    setLoadError(value);
  }, []);

  function resetFilter() {
    setKeyword('');
    setCategory('all');
  }

  // ==========================================
  // QUẢN LÝ THAO TÁC VÀ THÔNG BÁO
  // ==========================================

  async function exclusive(action) {
    if (lock.current) {
      throw new Error(
        'Đang xử lý dữ liệu. Vui lòng thử lại.'
      );
    }

    lock.current = true;
    setBusy(true);

    try {
      return await action();
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  function requireReadable() {
    if (errorRef.current) {
      throw new Error(
        'Hãy khôi phục hoặc sửa dữ liệu trước khi tiếp tục.'
      );
    }
  }

  function reportError(error) {
    setDialog({
      title: 'Có lỗi xảy ra',
      message:
        error?.message ||
        'Không thể xử lý dữ liệu.',
      type: 'error',
    });
  }

  function ask(
    title,
    message,
    action,
    type = 'warning'
  ) {
    setDialog({
      title,
      message,
      action,
      type,
    });
  }

  async function runUI(action) {
    try {
      await action();
    } catch (error) {
      reportError(error);
    }
  }

  // ==========================================
  // KHỞI TẠO DỮ LIỆU
  // ==========================================

  const initialize = useCallback(async () => {
    if (lock.current) return;

    lock.current = true;

    setLoading(true);
    setNotice('');

    const warnings = [];

    try {
      const results = await Promise.allSettled([
        loadNotes(),
        loadSettings(),
        loadDraft(),
        getBackupInfo(),
        readLegacyWebNotes(),
      ]);

      const [
        main,
        config,
        unfinished,
        backup,
        legacy,
      ] = results;

      if (main.status === 'fulfilled') {
        publishNotes(main.value);
        publishError('');
      } else {
        publishNotes([]);

        publishError(
          'Không thể đọc notes.json: ' +
            (
              main.reason?.message ||
              'Dữ liệu không hợp lệ.'
            )
        );
      }

      if (config.status === 'fulfilled') {
        publishSettings(config.value);
      } else {
        warnings.push(
          'Không đọc được cài đặt.'
        );
      }

      if (unfinished.status === 'fulfilled') {
        publishDraft(unfinished.value);
      } else {
        warnings.push(
          'Không đọc được bản nháp.'
        );
      }

      if (backup.status === 'fulfilled') {
        setBackupInfo(backup.value);
      } else {
        setBackupInfo(null);

        warnings.push(
          'Bản sao lưu không đọc được.'
        );
      }

      if (legacy.status === 'fulfilled') {
        setLegacyNotes(legacy.value);
      } else {
        setLegacyNotes([]);

        warnings.push(
          'Không đọc được dữ liệu V1 trên Web.'
        );
      }

      setNotice(warnings.join(' '));
    } finally {
      lock.current = false;
      setLoading(false);
    }
  }, [
    publishNotes,
    publishSettings,
    publishDraft,
    publishError,
  ]);

  // Đã bổ sung dependency initialize
  useEffect(() => {
    initialize();
  }, [initialize]);

  // ==========================================
  // LƯU DỮ LIỆU
  // ==========================================

  async function commit(next) {
    const saved = await saveNotes(next);

    publishNotes(saved);

    return saved;
  }

  function findActive(id) {
    return notesRef.current.find(
      (note) =>
        note.id === id &&
        !note.deletedAt
    );
  }

  // ==========================================
  // CÀI ĐẶT CÁ NHÂN
  // ==========================================

  function handleSettings(next) {
    return exclusive(async () => {
      const saved = await saveSettings(next);

      publishSettings(saved);
    });
  }

  function handleResetSettings() {
    return exclusive(async () => {
      publishSettings(
        await resetSettings()
      );
    });
  }

  function toggleTheme() {
    return runUI(() =>
      handleSettings({
        ...settingsRef.current,
        darkMode:
          !settingsRef.current.darkMode,
      })
    );
  }

  function handleSortChange(value) {
    return runUI(() =>
      handleSettings({
        ...settingsRef.current,
        sortBy: value,
      })
    );
  }

  // ==========================================
  // BẢN NHÁP
  // ==========================================

  async function persistDraft(
    key,
    value,
    force = false
  ) {
    const session = sessionRef.current;

    if (
      !session ||
      session.key !== key ||
      (!session.acceptDraft && !force)
    ) {
      return;
    }

    if (
      !force &&
      (
        !settingsRef.current.autoSaveDraft ||
        session.closing
      )
    ) {
      return;
    }

    const revision = ++draftRevision.current;

    const saved =
      value === null
        ? await clearDraft()
        : await saveDraft(value);

    if (revision === draftRevision.current) {
      publishDraft(saved);
    }
  }

  async function removeDraft() {
    const revision = ++draftRevision.current;

    await clearDraft();

    if (revision === draftRevision.current) {
      publishDraft(null);
    }
  }

  function startForm(note, restored) {
    const key = ++nextSession.current;

    sessionRef.current = {
      key,
      acceptDraft: true,
      closing: false,
    };

    setForm({
      key,
      note: note || null,
      draft: restored || null,
    });
  }

  function requestForm(note = null) {
    if (
      lock.current ||
      errorRef.current ||
      sessionRef.current
    ) {
      return;
    }

    const current = draftRef.current;

    if (
      current &&
      (current.noteId || null) !==
        (note?.id || null)
    ) {
      ask(
        'Bạn đang có bản nháp khác',
        'Mở trang này sẽ bỏ bản nháp hiện tại. Bạn có thể chọn Hủy và tiếp tục bản nháp trong Cài đặt.',
        () =>
          exclusive(async () => {
            await removeDraft();
            startForm(note, null);
          })
      );

      return;
    }

    startForm(note, current);
  }

  function resumeDraft() {
    return runUI(async () => {
      if (
        lock.current ||
        sessionRef.current
      ) {
        throw new Error(
          'Đang xử lý trang viết.'
        );
      }

      requireReadable();

      const current = draftRef.current;

      if (!current) {
        throw new Error(
          'Không còn bản nháp.'
        );
      }

      const target = current.noteId
        ? findActive(current.noteId)
        : null;

      startForm(target, {
        ...current,
        noteId: target?.id || null,
      });
    });
  }

  async function closeForm(key, options) {
    return exclusive(async () => {
      const session = sessionRef.current;

      if (
        !session ||
        session.key !== key
      ) {
        throw new Error(
          'Trang viết không còn mở.'
        );
      }

      session.closing = true;
      session.acceptDraft = false;

      try {
        if (options?.keepDraft) {
          await persistDraft(
            key,
            options.values,
            true
          );
        } else {
          await removeDraft();
        }

        sessionRef.current = null;
        setForm(null);
      } catch (error) {
        session.closing = false;
        session.acceptDraft = true;

        throw error;
      }
    });
  }

  // ==========================================
  // THÊM VÀ SỬA GHI CHÚ
  // ==========================================

  async function handleSaveNote(key, data) {
    return exclusive(async () => {
      requireReadable();

      const session = sessionRef.current;

      if (
        !session ||
        session.key !== key ||
        form?.key !== key
      ) {
        throw new Error(
          'Trang viết không còn mở.'
        );
      }

      if (!data.title?.trim()) {
        throw new Error(
          'Vui lòng nhập tiêu đề.'
        );
      }

      session.closing = true;
      session.acceptDraft = false;

      try {
        const changes = {
          title: data.title
            .trim()
            .normalize('NFC'),

          content: String(
            data.content || ''
          )
            .trim()
            .normalize('NFC'),

          category: data.category,
          paperColor: data.paperColor,
          pinned: data.pinned === true,
        };

        const current = notesRef.current;

        const old = form.note
          ? findActive(form.note.id)
          : null;

        if (form.note && !old) {
          throw new Error(
            'Ghi chú gốc không còn tồn tại.'
          );
        }

        const nextNote = old

          ? updateNote(old, changes)

          : createNote(changes);

        await commit(
          old
            ? current.map((note) =>
                note.id === old.id
                  ? nextNote
                  : note
              )
            : [nextNote, ...current]
        );
      } catch (error) {
        session.closing = false;
        session.acceptDraft = true;

        throw error;
      }

      let warning = '';

      try {
        await removeDraft();
      } catch {
        warning =
          ' Ghi chú đã lưu, nhưng chưa xóa được bản nháp. Hãy xóa bản nháp trong Cài đặt.';
      }

      sessionRef.current = null;

      setForm(null);
      resetFilter();
      setTab('home');

      setNotice(
        (
          form.note
            ? 'Đã cập nhật ghi chú.'
            : 'Đã thêm ghi chú mới.'
        ) + warning
      );
    });
  }

  // ==========================================
  // GHIM GHI CHÚ
  // ==========================================

  function handlePin(note) {
    return runUI(() =>
      exclusive(async () => {
        requireReadable();

        const current = findActive(note.id);

        if (!current) {
          throw new Error(
            'Không tìm thấy ghi chú.'
          );
        }

        await commit(
          notesRef.current.map((item) =>
            item.id === current.id
              ? updateNote(item, {
                  pinned: !item.pinned,
                })
              : item
          )
        );

        setNotice(
          current.pinned
            ? 'Đã bỏ ghim ghi chú.'
            : 'Đã ghim ghi chú.'
        );
      })
    );
  }

  // ==========================================
  // SAO CHÉP GHI CHÚ
  // ==========================================

  function handleDuplicate(note) {
    return runUI(() =>
      exclusive(async () => {
        requireReadable();

        const current = findActive(note.id);

        if (!current) {
          throw new Error(
            'Không tìm thấy ghi chú.'
          );
        }

        await commit([
          duplicateNote(current),
          ...notesRef.current,
        ]);

        resetFilter();

        setNotice(
          'Đã sao chép ghi chú.'
        );
      })
    );
  }

  // ==========================================
  // XÓA GHI CHÚ
  // ==========================================

  function handleDelete(note) {
    ask(
      'Chuyển vào thùng rác?',
      'Ghi chú "' +
        note.title +
        '" vẫn có thể được khôi phục.',
      () =>
        exclusive(async () => {
          requireReadable();

          if (!findActive(note.id)) {
            throw new Error(
              'Không tìm thấy ghi chú.'
            );
          }

          await commit(
            notesRef.current.map((item) =>
              item.id === note.id
                ? moveToTrash(item)
                : item
            )
          );

          setNotice(
            'Đã chuyển ghi chú vào thùng rác.'
          );
        }),
      'danger'
    );
  }

  // ==========================================
  // QUẢN LÝ THÙNG RÁC
  // ==========================================

  function trashAction(transform) {
    return exclusive(async () => {
      requireReadable();

      await commit(
        transform(notesRef.current)
      );
    });
  }

  function handleRestoreOne(note) {
    return trashAction((items) =>
      items.map((item) =>
        item.id === note.id &&
        item.deletedAt
          ? restoreFromTrash(item)
          : item
      )
    );
  }

  function handleDeleteForever(note) {
    return trashAction((items) =>
      items.filter(
        (item) =>
          item.id !== note.id ||
          !item.deletedAt
      )
    );
  }

  function handleRestoreAll() {
    return trashAction((items) =>
      items.map((item) =>
        item.deletedAt
          ? restoreFromTrash(item)
          : item
      )
    );
  }

  function handleEmptyTrash() {
    return trashAction((items) =>
      items.filter(
        (item) => !item.deletedAt
      )
    );
  }

  function openTrash(from) {
    setTrashFrom(from);
    setTab('trash');
  }

  // ==========================================
  // SAO LƯU VÀ KHÔI PHỤC
  // ==========================================

  function handleBackup() {
    return exclusive(async () => {
      requireReadable();

      const result = await backupNotes(
        notesRef.current
      );

      const info = { ...result };
      delete info.notes;

      setBackupInfo(info);
    });
  }

  function handleRefreshBackup() {
    return exclusive(async () => {
      try {
        setBackupInfo(
          await getBackupInfo()
        );
      } catch (error) {
        setBackupInfo(null);

        throw error;
      }
    });
  }

  function handleRestoreBackup() {
    return exclusive(async () => {
      publishNotes(
        await restoreNotes()
      );

      publishError('');
      resetFilter();
      setNotice('');
    });
  }

  function handleClear() {
    return exclusive(async () => {
      await clearNotes();

      publishNotes([]);
      publishError('');
      resetFilter();
      setNotice('');
    });
  }

  function handleImport(raw, mode) {
    return exclusive(async () => {
      if (mode === 'merge') {
        requireReadable();
      }

      publishNotes(
        await importNotesJSON(raw, mode)
      );

      publishError('');
      resetFilter();
    });
  }

  // ==========================================
  // KHÔI PHỤC DỮ LIỆU PHIÊN BẢN CŨ
  // ==========================================

  function recoverLegacy() {
    ask(
      'Khôi phục ghi chú V1?',
      'Sẽ gộp các ghi chú V1 còn thiếu vào dữ liệu hiện tại. Các ghi chú đã xóa trước đây có thể xuất hiện lại.',
      () =>
        exclusive(async () => {
          requireReadable();

          const ids = new Set(
            notesRef.current.map(
              (note) => note.id
            )
          );

          const missing = (
            await readLegacyWebNotes()
          ).filter(
            (note) => !ids.has(note.id)
          );

          await commit([
            ...notesRef.current,
            ...missing,
          ]);

          setNotice(
            'Đã khôi phục ' +
              missing.length +
              ' ghi chú V1.'
          );
        })
    );
  }

  function confirmDialog() {
    const action = dialog?.action;

    setDialog(null);

    if (action) {
      runUI(action);
    }
  }

  // ==========================================
  // HEADER TRANG CHỦ
  // ==========================================

  function homeHeader() {
    return (
      <View>
        <Header
          theme={theme}
          dark={settings.darkMode}
          onToggleTheme={toggleTheme}
          total={active.length}
          pinned={stats.pinned}
          today={stats.today}
          busy={busy}
        />

        {draft && !loadError && (
          <TouchableOpacity
            disabled={busy}
            onPress={resumeDraft}
            style={[
              styles.banner,
              {
                backgroundColor: theme.primarySoft,
                borderColor: theme.primary,
              },
            ]}
          >
            <Ionicons
              name="document-text-outline"
              size={22}
              color={theme.primary}
            />

            <View style={{ flex: 1 }}>
              <Text
                style={[
                  styles.label,
                  { color: theme.primary },
                ]}
              >
                Tiếp tục bản nháp
              </Text>

              <Text
                numberOfLines={1}
                style={[
                  styles.small,
                  { color: theme.primary },
                ]}
              >
                {draft.title ||
                  'Trang viết chưa đặt tên'}
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={18}
              color={theme.primary}
            />
          </TouchableOpacity>
        )}

        <SearchBar
          theme={theme}
          value={keyword}
          onChange={setKeyword}
        />

        <CategoryFilter
          theme={theme}
          notes={active}
          selected={category}
          onSelect={setCategory}
        />

        <SortMenu
          theme={theme}
          sortBy={settings.sortBy}
          onChange={handleSortChange}
          total={filteredNotes.length}
        />
      </View>
    );
  }

  // ==========================================
  // MÀN HÌNH LOADING
  // ==========================================

  if (loading) {
    return (
      <SafeAreaView
        style={[
          styles.loading,
          {
            backgroundColor: theme.background,
          },
        ]}
      >
        <View
          style={[
            styles.loadingBook,
            {
              backgroundColor: theme.cover,
            },
          ]}
        >
          <SpiralBinding
            theme={theme}
            count={7}
          />

          <LinedPaper
            theme={theme}
            lines={8}
            style={{ margin: 5 }}
          >
            <Text
              style={[
                styles.heading,
                { color: theme.text },
              ]}
            >
              Khoi Notebook
            </Text>

            <Text
              style={[
                styles.small,
                {
                  color: theme.textSecondary,
                },
              ]}
            >
              SIGNATURE EDITION
            </Text>
          </LinedPaper>
        </View>

        <ActivityIndicator
          color={theme.primary}
          size="large"
        />

        <Text
          style={[
            styles.small,
            { color: theme.textSecondary },
          ]}
        >
          Đang mở sổ tay...
        </Text>
      </SafeAreaView>
    );
  }

  // ==========================================
  // ĐIỀU HƯỚNG MÀN HÌNH
  // ==========================================

  const innerScreen =
    tab === 'statistics' ? (
      <Statistics
        theme={theme}
        notes={notes}
      />
    ) : tab === 'data' ? (
      <>
        {legacyMissing.length > 0 &&
          !loadError && (
            <TouchableOpacity
              disabled={busy}
              onPress={recoverLegacy}
              style={[
                styles.banner,
                {
                  backgroundColor:
                    theme.primarySoft,
                  borderColor:
                    theme.primary,
                },
              ]}
            >
              <Ionicons
                name="archive-outline"
                size={22}
                color={theme.primary}
              />

              <Text
                style={[
                  styles.label,
                  {
                    flex: 1,
                    color: theme.primary,
                  },
                ]}
              >
                Khôi phục {legacyMissing.length}{' '}
                ghi chú V1 còn thiếu
              </Text>
            </TouchableOpacity>
          )}

        <DataManager
          theme={theme}
          notes={notes}
          backupInfo={backupInfo}
          loadError={loadError}
          onBackup={
            loadError
              ? undefined
              : handleBackup
          }
          onRestore={handleRestoreBackup}
          onClear={handleClear}
          onImport={handleImport}
          onRefreshBackup={handleRefreshBackup}
          onOpenTrash={() => openTrash('data')}
        />
      </>
    ) : tab === 'settings' ? (
      <Settings
        theme={theme}
        settings={settings}
        draft={draft}
        trashCount={stats.trash}
        onChange={handleSettings}
        onReset={handleResetSettings}
        onOpenTrash={() => openTrash('settings')}
        onResumeDraft={resumeDraft}
        onClearDraft={() =>
          exclusive(removeDraft)
        }
      />
    ) : (
      <TrashScreen
        theme={theme}
        notes={notes}
        onBack={() => setTab(trashFrom)}
        onRestore={
          loadError
            ? undefined
            : handleRestoreOne
        }
        onDeleteForever={
          loadError
            ? undefined
            : handleDeleteForever
        }
        onRestoreAll={
          loadError
            ? undefined
            : handleRestoreAll
        }
        onEmptyTrash={
          loadError
            ? undefined
            : handleEmptyTrash
        }
      />
    );

  // ==========================================
  // GIAO DIỆN CHÍNH
  // ==========================================

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[
        styles.safe,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <StatusBar
        barStyle={
          settings.darkMode
            ? 'light-content'
            : 'dark-content'
        }
        backgroundColor={theme.background}
      />

      <View style={styles.app}>
        {!!loadError && (
          <View
            style={[
              styles.banner,
              {
                borderColor: theme.danger,
                backgroundColor: theme.dangerSoft,
              },
            ]}
          >
            <Ionicons
              name="warning-outline"
              size={23}
              color={theme.danger}
            />

            <View style={{ flex: 1 }}>
              <Text
                style={[
                  styles.small,
                  { color: theme.danger },
                ]}
              >
                {loadError}
              </Text>

              <TouchableOpacity
                disabled={busy}
                onPress={initialize}
              >
                <Text
                  style={[
                    styles.label,
                    { color: theme.danger },
                  ]}
                >
                  Thử đọc lại
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                disabled={busy}
                onPress={() => setTab('data')}
              >
                <Text
                  style={[
                    styles.label,
                    { color: theme.danger },
                  ]}
                >
                  Mở dữ liệu để khôi phục
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {!!notice && (
          <View
            style={[
              styles.banner,
              {
                backgroundColor: theme.primarySoft,
                borderColor: theme.border,
              },
            ]}
          >
            <Text
              accessibilityLiveRegion="polite"
              style={[
                styles.small,
                {
                  flex: 1,
                  color: theme.text,
                },
              ]}
            >
              {notice}
            </Text>

            <TouchableOpacity
              accessibilityLabel="Đóng thông báo"
              onPress={() => setNotice('')}
            >
              <Ionicons
                name="close"
                size={20}
                color={theme.primary}
              />
            </TouchableOpacity>
          </View>
        )}

        {tab === 'home' ? (
          <FlatList
            style={{ flex: 1 }}
            contentContainerStyle={styles.content}
            data={filteredNotes}
            keyExtractor={(item) => item.id}
            extraData={settings}
            keyboardShouldPersistTaps="handled"
            ListHeaderComponent={homeHeader()}
            renderItem={({ item, index }) => (
              <NoteCard
                note={item}
                index={index}
                theme={theme}
                darkMode={settings.darkMode}
                fontSize={settings.fontSize}
                showLines={settings.showLines}
                onEdit={
                  !busy && !loadError
                    ? requestForm
                    : undefined
                }
                onDelete={
                  !busy && !loadError
                    ? handleDelete
                    : undefined
                }
                onPin={
                  !busy && !loadError
                    ? handlePin
                    : undefined
                }
                onDuplicate={
                  !busy && !loadError
                    ? handleDuplicate
                    : undefined
                }
              />
            )}
            ListEmptyComponent={
              <EmptyState
                theme={theme}
                filtered={
                  !!keyword ||
                  category !== 'all'
                }
                blocked={!!loadError}
                onAdd={
                  busy
                    ? undefined
                    : () => requestForm()
                }
                onReset={resetFilter}
                onOpenData={() => setTab('data')}
              />
            }
          />
        ) : (
          <ScrollView
            key={tab}
            style={{ flex: 1 }}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
          >
            {innerScreen}
          </ScrollView>
        )}

        {busy && (
          <View
            style={[
              styles.processing,
              {
                backgroundColor: theme.primarySoft,
              },
            ]}
          >
            <ActivityIndicator
              color={theme.primary}
              size="small"
            />

            <Text
              style={[
                styles.small,
                { color: theme.primary },
              ]}
            >
              Đang xử lý dữ liệu...
            </Text>
          </View>
        )}

        <BottomNavigation
          theme={theme}
          tab={tab}
          onChange={setTab}
          onAdd={
            loadError
              ? undefined
              : () => requestForm()
          }
          disabled={busy}
        />

        {form && (
          <NoteForm
            key={form.key}
            visible
            note={form.note}
            draft={form.draft}
            theme={theme}
            darkMode={settings.darkMode}
            fontSize={settings.fontSize}
            showLines={settings.showLines}
            defaultPaperColor={settings.paperColor}
            autoSaveDraft={settings.autoSaveDraft}
            onDraftChange={(value) =>
              persistDraft(form.key, value)
            }
            onSave={(data) =>
              handleSaveNote(form.key, data)
            }
            onClose={(options) =>
              closeForm(form.key, options)
            }
          />
        )}

        <Modal
          visible={!!dialog}
          transparent
          animationType="fade"
          onRequestClose={() => setDialog(null)}
        >
          <View style={styles.overlay}>
            <View
              style={[
                styles.dialog,
                {
                  backgroundColor: theme.cover,
                },
              ]}
            >
              <SpiralBinding
                theme={theme}
                count={7}
              />

              <LinedPaper
                theme={theme}
                lines={20}
                style={{ margin: 5 }}
              >
                <Ionicons
                  name={
                    dialog?.type === 'error' ||
                    dialog?.type === 'danger'
                      ? 'warning-outline'
                      : 'help-circle-outline'
                  }
                  size={32}
                  color={
                    dialog?.type === 'warning'
                      ? theme.warning
                      : theme.danger
                  }
                />

                <Text
                  style={[
                    styles.heading,
                    { color: theme.text },
                  ]}
                >
                  {dialog?.title}
                </Text>

                <Text
                  style={[
                    styles.small,
                    {
                      color: theme.textSecondary,
                      marginVertical: 12,
                    },
                  ]}
                >
                  {dialog?.message}
                </Text>

                <View style={styles.dialogActions}>
                  {!!dialog?.action && (
                    <TouchableOpacity
                      onPress={() => setDialog(null)}
                      style={[
                        styles.button,
                        {
                          backgroundColor:
                            theme.surfaceSecondary,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.label,
                          { color: theme.text },
                        ]}
                      >
                        Hủy
                      </Text>
                    </TouchableOpacity>
                  )}

                  <TouchableOpacity
                    onPress={confirmDialog}
                    style={[
                      styles.button,
                      {
                        backgroundColor:
                          dialog?.type === 'danger'
                            ? theme.danger
                            : theme.primary,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.label,
                        { color: theme.background },
                      ]}
                    >
                      {dialog?.action
                        ? 'Xác nhận'
                        : 'Đóng'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </LinedPaper>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NotebookApp />
    </SafeAreaProvider>
  );
}

// ==========================================
// STYLES — DIGITAL PAPER SIGNATURE EDITION
// ==========================================

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },

  app: {
    flex: 1,
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
  },

  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },

  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
    padding: 20,
  },

  loadingBook: {
    width: '100%',
    maxWidth: 250,
    borderRadius: 10,
    overflow: 'hidden',
  },

  heading: {
    fontFamily: font,
    fontSize: 20,
    lineHeight: 31,
    fontWeight: '700',
    letterSpacing: 0,
  },

  label: {
    fontFamily: font,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: '700',
  },

  small: {
    fontFamily: font,
    fontSize: 12,
    lineHeight: 21,
  },

  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    padding: 11,
    margin: 10,
    gap: 8,
    borderRadius: 6,
  },

  processing: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 8,
  },

  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 16,
  },

  dialog: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 10,
    overflow: 'hidden',
  },

  dialogActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  button: {
    flexGrow: 1,
    minHeight: 44,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  },
});