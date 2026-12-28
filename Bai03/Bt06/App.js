import React, {
  useState,
  useEffect,
  useRef,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Keyboard,
  Platform,
  Alert,
  useWindowDimensions,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import Header from './components/Header';
import Statistics from './components/Statistics';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import NoteCard from './components/NoteCard';
import NoteEditor from './components/NoteEditor';
import BottomNavigation from './components/BottomNavigation';
import Profile from './components/Profile';
import Toast from './components/Toast';
import SortMenu from './components/SortMenu';

import {
  COLORS,
  CATEGORIES,
} from './constants/theme';

import {
  saveNotes,
  loadNotes,
  loadDraft,
  clearDraft,
  saveTheme,
  loadTheme,
} from './utils/storage';

const serif = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  web: 'Georgia',
});

const normalize = (value = '') =>
  String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();

export default function App() {
  const [notes, setNotes] = useState([]);
  const [draft, setDraft] = useState(null);
  const [theme, setTheme] = useState('light');

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [storageStatus, setStorageStatus] =
    useState('saved');

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [activeTab, setActiveTab] = useState('home');
  const [layout, setLayout] = useState('grid');
  const [sortBy, setSortBy] = useState('newest');

  const [editorVisible, setEditorVisible] =
    useState(false);

  const [editingNote, setEditingNote] = useState(null);
  const [toast, setToast] = useState(null);

  const notesRef = useRef([]);
  const queueRef = useRef(Promise.resolve());

  const { width } = useWindowDimensions();

  const darkMode = theme === 'dark';
  const colors = COLORS[theme] || COLORS.light;
  const isGrid = layout === 'grid' && width >= 360;

  const showToast = (data) => {
    setToast({
      ...data,
      key: Date.now() + Math.random(),
    });
  };

  const notifyError = (message) => {
    showToast({
      type: 'error',
      title: 'Đã xảy ra lỗi',
      message,
    });
  };

  const openEditor = (note = null) => {
    Keyboard.dismiss();
    setEditingNote(note);
    setEditorVisible(true);
  };

  // Khởi tạo và tự động khôi phục bản nháp
  const initialize = async () => {
    setLoading(true);
    setLoadError(false);

    try {
      const [
        storedNotes,
        storedDraft,
        storedTheme,
      ] = await Promise.all([
        loadNotes(),
        loadDraft(),
        loadTheme(),
      ]);

      if (!Array.isArray(storedNotes)) {
        throw new Error('Invalid notes');
      }

      notesRef.current = storedNotes;

      setNotes(storedNotes);
      setDraft(storedDraft);
      setTheme(
        storedTheme === 'dark' ? 'dark' : 'light'
      );

      setStorageStatus('saved');

      if (storedDraft) {
        openEditor(storedDraft);

        showToast({
          type: 'info',
          title: 'Đã khôi phục bản nháp',
          message: 'Tiếp tục nội dung đang soạn thảo.',
        });
      }
    } catch {
      setLoadError(true);
      setStorageStatus('error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    initialize();
  }, []);

  // Lưu dữ liệu tuần tự
  const updateNotes = (updater) => {
    const task = queueRef.current
      .catch(() => {})
      .then(async () => {
        setStorageStatus('saving');

        try {
          const updated = updater(notesRef.current);

          await saveNotes(updated);

          notesRef.current = updated;
          setNotes(updated);
          setStorageStatus('saved');

          return updated;
        } catch (error) {
          setStorageStatus('error');
          throw error;
        }
      });

    queueRef.current = task;
    return task;
  };

  // Thêm và cập nhật ghi chú
  const handleSaveNote = async (note) => {
    let existed = false;

    await updateNotes((previous) => {
      existed = previous.some(
        (item) => item.id === note.id
      );

      return existed
        ? previous.map((item) =>
            item.id === note.id ? note : item
          )
        : [note, ...previous];
    });

    setActiveTab('home');
    setCategory('Tất cả');
    setSearch('');

    showToast({
      type: 'success',
      title: existed
        ? 'Đã cập nhật ghi chú'
        : 'Đã tạo ghi chú mới',
      message: 'Nội dung đã được lưu trên thiết bị.',
    });
  };

  // Hoàn tác xóa
  const restoreDeletedNote = async (note) => {
    try {
      await updateNotes((previous) => {
        if (
          previous.some((item) => item.id === note.id)
        ) {
          return previous;
        }

        return [note, ...previous];
      });

      showToast({
        type: 'success',
        title: 'Đã hoàn tác',
        message: 'Ghi chú đã được khôi phục.',
      });
    } catch {
      notifyError('Không thể khôi phục ghi chú.');
    }
  };

  // Xóa ghi chú
  const handleDelete = async (id) => {
    let deletedNote = null;

    try {
      await updateNotes((previous) => {
        deletedNote = previous.find(
          (item) => item.id === id
        );

        return previous.filter(
          (item) => item.id !== id
        );
      });

      if (!deletedNote) return;

      const storedDraft = await loadDraft();

      if (storedDraft?.id === id) {
        await clearDraft();
        setDraft(null);
      }

      showToast({
        type: 'delete',
        title: 'Đã xóa ghi chú',
        message: deletedNote.title,
        duration: 5000,
        actionLabel: 'Hoàn tác',
        action: () =>
          restoreDeletedNote(deletedNote),
      });
    } catch {
      notifyError('Không thể hoàn tất thao tác xóa.');
    }
  };

  // Đánh dấu quan trọng
  const handleToggleImportant = async (id) => {
    let updatedNote = null;

    try {
      await updateNotes((previous) =>
        previous.map((note) => {
          if (note.id !== id) return note;

          updatedNote = {
            ...note,
            important: !note.important,
            updatedAt: new Date().toISOString(),
          };

          return updatedNote;
        })
      );

      if (!updatedNote) return;

      showToast({
        type: 'success',
        title: updatedNote.important
          ? 'Đã đánh dấu quan trọng'
          : 'Đã bỏ đánh dấu',
        message: updatedNote.title,
      });
    } catch {
      notifyError('Không thể cập nhật ghi chú.');
    }
  };

  // Chuyển giao diện
  const handleToggleTheme = async () => {
    const nextTheme = darkMode ? 'light' : 'dark';

    try {
      await saveTheme(nextTheme);
      setTheme(nextTheme);

      showToast({
        type: 'info',
        title:
          nextTheme === 'dark'
            ? 'Midnight Edition'
            : 'Ivory Paper Edition',
        message: 'Đã thay đổi giao diện.',
      });
    } catch {
      notifyError('Không thể lưu giao diện.');
    }
  };

  const handleRestoreDraft = () => {
    if (draft) {
      openEditor(draft);
    }
  };

  // Kiểm tra bản nháp trước khi mở editor
  const requestEditor = (note = null) => {
    if (!draft) {
      openEditor(note);
      return;
    }

    if (note && draft.id === note.id) {
      openEditor(draft);
      return;
    }

    const discardAndOpen = async () => {
      try {
        await clearDraft();
        setDraft(null);
        openEditor(note);
      } catch {
        notifyError('Không thể xóa bản nháp.');
      }
    };

    if (Platform.OS === 'web') {
      if (
        window.confirm(
          'Bạn có bản nháp chưa lưu.\n' +
          'OK: Tiếp tục bản nháp.\n' +
          'Cancel: Chọn thao tác khác.'
        )
      ) {
        handleRestoreDraft();
      } else if (
        window.confirm(
          'Bỏ bản nháp và mở ghi chú khác?'
        )
      ) {
        discardAndOpen();
      }

      return;
    }

    Alert.alert(
      'Bản nháp chưa lưu',
      'Bạn muốn tiếp tục hay bỏ bản nháp?',
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Bỏ bản nháp',
          style: 'destructive',
          onPress: discardAndOpen,
        },
        {
          text: 'Tiếp tục',
          onPress: handleRestoreDraft,
        },
      ]
    );
  };

  const handleCloseEditor = async () => {
    try {
      const storedDraft = await loadDraft();

      setDraft(storedDraft);
      setEditorVisible(false);
      setEditingNote(null);
    } catch (error) {
      notifyError('Không thể đọc bản nháp.');
      throw error;
    }
  };

  const handleDiscardDraft = () => {
    const discard = async () => {
      try {
        await clearDraft();
        setDraft(null);

        showToast({
          type: 'info',
          title: 'Đã bỏ bản nháp',
          message: 'Nội dung chưa lưu đã được xóa.',
        });
      } catch {
        notifyError('Không thể xóa bản nháp.');
      }
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Bạn muốn bỏ bản nháp?')) {
        discard();
      }
      return;
    }

    Alert.alert(
      'Bỏ bản nháp',
      'Nội dung chưa lưu sẽ bị xóa.',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: discard,
        },
      ]
    );
  };

  const handleChangeTab = (tab) => {
    Keyboard.dismiss();
    setActiveTab(tab);
    setCategory('Tất cả');
    setSearch('');
  };

  const keyword = normalize(search.trim());

  // Tìm kiếm, lọc và sắp xếp
  const filteredNotes = notes
    .filter((note) => {
      const matchesSearch =
        normalize(note.title).includes(keyword) ||
        normalize(note.content).includes(keyword);

      const matchesCategory =
        category === 'Tất cả' ||
        note.category === category;

      const matchesImportant =
        activeTab !== 'important' ||
        note.important;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesImportant
      );
    })
    .sort((a, b) => {
      const dateA = new Date(
        a.updatedAt || a.createdAt
      ).getTime() || 0;

      const dateB = new Date(
        b.updatedAt || b.createdAt
      ).getTime() || 0;

      switch (sortBy) {
        case 'oldest':
          return dateA - dateB;

        case 'az':
          return String(a.title || '').localeCompare(
            String(b.title || ''),
            'vi'
          );

        case 'za':
          return String(b.title || '').localeCompare(
            String(a.title || ''),
            'vi'
          );

        default:
          return dateB - dateA;
      }
    });

  const PrimaryButton = ({
    label,
    icon,
    onPress,
  }) => (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.primaryButton,
        { backgroundColor: colors.primary },
      ]}
    >
      <Ionicons
        name={icon}
        size={19}
        color={colors.onPrimary}
      />

      <Text
        style={{
          color: colors.onPrimary,
          fontSize: 13,
          fontWeight: '700',
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  if (loading || loadError) {
    return (
      <SafeAreaView
        style={[
          styles.loadingScreen,
          { backgroundColor: colors.background },
        ]}
      >
        <View
          style={[
            styles.loadingLogo,
            { backgroundColor: colors.primary },
          ]}
        >
          <Ionicons
            name="book-outline"
            size={40}
            color={colors.onPrimary}
          />
        </View>

        <Text
          style={[
            styles.loadingBrand,
            { color: colors.text },
          ]}
        >
          khoi.
        </Text>

        <Text
          style={[
            styles.eyebrow,
            { color: colors.secondary },
          ]}
        >
          MODERN EDITORIAL 2.0
        </Text>

        {loadError ? (
          <>
            <Text
              style={{
                color: colors.danger,
                marginVertical: 20,
              }}
            >
              Không thể đọc dữ liệu.
            </Text>

            <PrimaryButton
              label="Thử lại"
              icon="refresh-outline"
              onPress={initialize}
            />
          </>
        ) : (
          <ActivityIndicator
            color={colors.primary}
            size="large"
            style={{ marginTop: 30 }}
          />
        )}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: colors.background },
      ]}
    >
      <StatusBar
        barStyle={
          darkMode ? 'light-content' : 'dark-content'
        }
        backgroundColor={colors.background}
      />

      {editorVisible ? (
        <NoteEditor
          note={editingNote}
          colors={colors}
          onSave={handleSaveNote}
          onClose={handleCloseEditor}
          onToast={showToast}
        />
      ) : (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollContent}
          >
            {activeTab === 'profile' ? (
              <Profile
                notes={notes}
                colors={colors}
                darkMode={darkMode}
                onToggleTheme={handleToggleTheme}
              />
            ) : (
              <>
                <Header
                  colors={colors}
                  darkMode={darkMode}
                  onToggleTheme={handleToggleTheme}
                  onProfile={() =>
                    handleChangeTab('profile')
                  }
                />

                <Statistics
                  notes={notes}
                  colors={colors}
                  onShowAll={() =>
                    handleChangeTab('home')
                  }
                  onShowImportant={() =>
                    handleChangeTab('important')
                  }
                />

                {draft && (
                  <View
                    style={[
                      styles.draftCard,
                      {
                        backgroundColor: colors.surface,
                        borderColor: colors.border,
                      },
                    ]}
                  >
                    <View style={styles.draftTop}>
                      <View style={styles.draftIcon}>
                        <Ionicons
                          name="document-text-outline"
                          size={23}
                          color="#17283E"
                        />
                      </View>

                      <View style={{ flex: 1 }}>
                        <Text
                          style={{
                            color: colors.text,
                            fontSize: 15,
                            fontWeight: '700',
                          }}
                        >
                          Bản nháp chưa lưu
                        </Text>

                        <Text
                          numberOfLines={1}
                          style={{
                            color: colors.secondary,
                            fontSize: 12,
                            marginTop: 5,
                          }}
                        >
                          {draft.title ||
                            'Chưa có tiêu đề'}
                        </Text>
                      </View>

                      <TouchableOpacity
                        onPress={handleDiscardDraft}
                      >
                        <Ionicons
                          name="close-circle-outline"
                          size={24}
                          color={colors.secondary}
                        />
                      </TouchableOpacity>
                    </View>

                    <PrimaryButton
                      label="Tiếp tục soạn thảo"
                      icon="create-outline"
                      onPress={handleRestoreDraft}
                    />
                  </View>
                )}

                <SearchBar
                  value={search}
                  onChangeText={setSearch}
                  resultCount={filteredNotes.length}
                  colors={colors}
                />

                <CategoryFilter
                  selected={category}
                  onSelect={setCategory}
                  colors={colors}
                />

                {activeTab === 'categories' && (
                  <View style={styles.categoryGrid}>
                    {CATEGORIES.map((item) => {
                      const count = notes.filter(
                        (note) =>
                          note.category === item.name
                      ).length;

                      return (
                        <TouchableOpacity
                          key={item.name}
                          onPress={() =>
                            setCategory(item.name)
                          }
                          style={[
                            styles.categoryCard,
                            {
                              backgroundColor:
                                item.background,
                              borderColor:
                                category === item.name
                                  ? '#17283E'
                                  : 'transparent',
                            },
                          ]}
                        >
                          <Ionicons
                            name={item.icon}
                            size={26}
                            color={item.ink}
                          />

                          <Text
                            style={styles.categoryName}
                          >
                            {item.name}
                          </Text>

                          <Text
                            style={styles.categoryCount}
                          >
                            {count} ghi chú
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                )}

                <View
                  style={[
                    styles.listHeading,
                    { borderTopColor: colors.border },
                  ]}
                >
                  <Text
                    style={[
                      styles.eyebrow,
                      { color: colors.secondary },
                    ]}
                  >
                    PERSONAL ARCHIVE
                  </Text>

                  <Text
                    style={[
                      styles.listTitle,
                      { color: colors.text },
                    ]}
                  >
                    {activeTab === 'important'
                      ? 'Quan trọng.'
                      : category !== 'Tất cả'
                      ? category
                      : 'The Notes.'}
                  </Text>

                  <Text
                    style={{
                      color: colors.secondary,
                      fontSize: 12,
                      marginTop: 5,
                    }}
                  >
                    {filteredNotes.length} ghi chú
                  </Text>
                </View>

                {/* Sắp xếp và thay đổi bố cục */}
                <View style={styles.controls}>
                  <SortMenu
                    value={sortBy}
                    onChange={setSortBy}
                    colors={colors}
                  />

                  <View
                    style={[
                      styles.layoutControl,
                      {
                        backgroundColor: colors.surface,
                        borderColor: colors.border,
                      },
                    ]}
                  >
                    {[
                      {
                        id: 'grid',
                        icon: 'grid-outline',
                      },
                      {
                        id: 'list',
                        icon: 'list-outline',
                      },
                    ].map((item) => (
                      <TouchableOpacity
                        key={item.id}
                        disabled={
                          item.id === 'grid' &&
                          width < 360
                        }
                        onPress={() =>
                          setLayout(item.id)
                        }
                        style={[
                          styles.layoutButton,
                          {
                            backgroundColor:
                              (
                                item.id === 'grid'
                                  ? isGrid
                                  : !isGrid
                              )
                                ? colors.primary
                                : 'transparent',
                          },
                        ]}
                      >
                        <Ionicons
                          name={item.icon}
                          size={20}
                          color={
                            (
                              item.id === 'grid'
                                ? isGrid
                                : !isGrid
                            )
                              ? colors.onPrimary
                              : colors.secondary
                          }
                        />
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {filteredNotes.length > 0 ? (
                  <View style={styles.noteGrid}>
                    {filteredNotes.map((note) => (
                      <View
                        key={note.id}
                        style={{
                          width: isGrid
                            ? '48.5%'
                            : '100%',
                        }}
                      >
                        <NoteCard
                          note={note}
                          colors={colors}
                          onEdit={requestEditor}
                          onDelete={handleDelete}
                          onToggleImportant={
                            handleToggleImportant
                          }
                          onToast={showToast}
                        />
                      </View>
                    ))}
                  </View>
                ) : (
                  <View
                    style={[
                      styles.emptyState,
                      {
                        backgroundColor: colors.surface,
                        borderColor: colors.border,
                      },
                    ]}
                  >
                    <View style={styles.emptyIcon}>
                      <Ionicons
                        name={
                          search
                            ? 'search-outline'
                            : activeTab === 'important'
                            ? 'star-outline'
                            : 'book-outline'
                        }
                        size={37}
                        color="#17283E"
                      />
                    </View>

                    <Text
                      style={[
                        styles.emptyTitle,
                        { color: colors.text },
                      ]}
                    >
                      {search
                        ? 'Không tìm thấy ghi chú'
                        : activeTab === 'important'
                        ? 'Chưa có ghi chú quan trọng'
                        : 'A blank page.'}
                    </Text>

                    <Text
                      style={[
                        styles.emptyDescription,
                        { color: colors.secondary },
                      ]}
                    >
                      {search
                        ? 'Hãy thử một từ khóa khác.'
                        : activeTab === 'important'
                        ? 'Đánh dấu sao để lưu những ghi chú quan trọng.'
                        : 'Mọi ý tưởng lớn đều bắt đầu từ một trang giấy trắng.'}
                    </Text>

                    <PrimaryButton
                      label={
                        search
                          ? 'Xóa tìm kiếm'
                          : activeTab === 'important'
                          ? 'Xem tất cả ghi chú'
                          : 'Tạo ghi chú mới'
                      }
                      icon={
                        search
                          ? 'refresh-outline'
                          : activeTab === 'important'
                          ? 'book-outline'
                          : 'add-outline'
                      }
                      onPress={() => {
                        if (search) {
                          setSearch('');
                        } else if (
                          activeTab === 'important'
                        ) {
                          handleChangeTab('home');
                        } else {
                          requestEditor();
                        }
                      }}
                    />
                  </View>
                )}
              </>
            )}

            <View
              style={[
                styles.footer,
                { borderTopColor: colors.border },
              ]}
            >
              <Text
                style={[
                  styles.footerSlogan,
                  { color: colors.text },
                ]}
              >
                Write it. Remember it.
              </Text>

              <Text
                style={[
                  styles.author,
                  { color: colors.secondary },
                ]}
              >
                AN EDITION BY LÊ NGỌC KHÔI
              </Text>

              <Text
                style={[
                  styles.author,
                  { color: colors.secondary },
                ]}
              >
                CDCNTT18B16
              </Text>

              <View style={styles.versionTag}>
                <Text style={styles.versionText}>
                  MODERN EDITORIAL 2.0
                </Text>
              </View>
            </View>
          </ScrollView>

          <View
            style={[
              styles.storageBar,
              {
                backgroundColor: colors.background,
                borderTopColor: colors.border,
              },
            ]}
          >
            <Ionicons
              name={
                storageStatus === 'error'
                  ? 'alert-circle-outline'
                  : storageStatus === 'saving'
                  ? 'sync-outline'
                  : 'shield-checkmark-outline'
              }
              size={15}
              color={
                storageStatus === 'error'
                  ? colors.danger
                  : storageStatus === 'saving'
                  ? colors.text
                  : colors.success
              }
            />

            <Text
              style={{
                fontSize: 10,
                fontWeight: '700',
                color:
                  storageStatus === 'error'
                    ? colors.danger
                    : storageStatus === 'saving'
                    ? colors.text
                    : colors.success,
              }}
            >
              {storageStatus === 'error'
                ? 'Lỗi lưu dữ liệu'
                : storageStatus === 'saving'
                ? 'Đang lưu...'
                : 'OFFLINE • Đã lưu trên thiết bị'}
            </Text>

            <Text
              style={{
                color: colors.secondary,
                fontSize: 9,
                marginLeft: 'auto',
              }}
            >
              VOL. 02
            </Text>
          </View>

          <BottomNavigation
            activeTab={activeTab}
            onChangeTab={handleChangeTab}
            onAdd={() => requestEditor()}
            colors={colors}
          />
        </>
      )}

      {/* Toast toàn ứng dụng */}
      <Toast
        toast={toast}
        onClose={() => setToast(null)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : 0,
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 28,
    width: '100%',
    maxWidth: 850,
    alignSelf: 'center',
  },

  loadingScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  loadingLogo: {
    width: 80,
    height: 80,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },

  loadingBrand: {
    fontFamily: serif,
    fontSize: 48,
    fontWeight: 'bold',
    letterSpacing: -2,
  },

  eyebrow: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.7,
  },

  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 11,
  },

  draftCard: {
    borderWidth: 1,
    borderRadius: 15,
    padding: 16,
    marginBottom: 22,
  },

  draftTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 15,
  },

  draftIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F5D77E',
    alignItems: 'center',
    justifyContent: 'center',
  },

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  categoryCard: {
    width: '48.5%',
    padding: 20,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
  },

  categoryName: {
    color: '#17283E',
    fontFamily: serif,
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 13,
  },

  categoryCount: {
    color: '#536074',
    fontSize: 12,
    marginTop: 5,
  },

  listHeading: {
    borderTopWidth: 1,
    paddingTop: 22,
    marginBottom: 15,
  },

  listTitle: {
    fontFamily: serif,
    fontSize: 31,
    fontWeight: 'bold',
    letterSpacing: -0.8,
    marginTop: 7,
  },

  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 18,
  },

  layoutControl: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 11,
    borderWidth: 1,
    gap: 3,
  },

  layoutButton: {
    padding: 8,
    borderRadius: 7,
  },

  noteGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  emptyState: {
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 16,
    padding: 28,
  },

  emptyIcon: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#F5D77E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  emptyTitle: {
    fontFamily: serif,
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  emptyDescription: {
    fontSize: 13,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 22,
  },

  footer: {
    borderTopWidth: 1,
    marginTop: 30,
    paddingTop: 24,
    alignItems: 'center',
  },

  footerSlogan: {
    fontFamily: serif,
    fontStyle: 'italic',
    fontSize: 19,
    marginBottom: 13,
  },

  author: {
    fontSize: 9,
    letterSpacing: 1.2,
    marginTop: 5,
  },

  versionTag: {
    backgroundColor: '#F5D77E',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 6,
    marginTop: 15,
  },

  versionText: {
    color: '#17283E',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1,
  },

  storageBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderTopWidth: 1,
  },
});