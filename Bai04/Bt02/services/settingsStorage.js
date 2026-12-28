import { Platform } from 'react-native';

import * as FileSystem from 'expo-file-system/legacy';

import {
  isValidPaperColor,
} from '../constants/paperColors';

import {
  isValidCategory,
  isValidDate,
} from '../utils/helpers';

// ==========================================
// KHOI NOTEBOOK - SIGNATURE EDITION
// Settings & Draft Storage V2.0
// ==========================================

const SETTINGS_FILE = 'settings.json';
const DRAFT_FILE = 'draft.json';

const WEB_PREFIX = 'khoi_notebook_';

const VALID_FONT_SIZES = [14, 16, 18, 20];

const VALID_SORT_OPTIONS = [
  'newest',
  'oldest',
  'az',
  'za',
  'pinned',
];

// DEFAULT SETTINGS

export const DEFAULT_SETTINGS = {
  version: 2,
  darkMode: false,
  fontSize: 16,
  paperColor: 'default',
  sortBy: 'newest',
  showLines: true,
  autoSaveDraft: true,
};

// WRITE QUEUE

let writeQueue = Promise.resolve();

function enqueue(action) {
  const task = writeQueue.then(action);

  writeQueue = task.catch(() => {});

  return task;
}

// STORAGE PATH

function getFilePath(filename) {
  if (!FileSystem.documentDirectory) {
    throw new Error(
      'Không tìm thấy thư mục lưu trữ.'
    );
  }

  return FileSystem.documentDirectory + filename;
}

// WEB STORAGE

function getWebStorage() {
  if (
    typeof globalThis.localStorage === 'undefined'
  ) {
    throw new Error(
      'Trình duyệt không hỗ trợ Local Storage.'
    );
  }

  return globalThis.localStorage;
}

// READ DATA

async function readData(filename) {
  await writeQueue;

  if (Platform.OS === 'web') {
    return getWebStorage().getItem(
      WEB_PREFIX + filename
    );
  }

  const path = getFilePath(filename);

  const info = await FileSystem.getInfoAsync(path);

  if (!info.exists) return null;

  return FileSystem.readAsStringAsync(path);
}

// WRITE DATA

async function writeData(filename, data) {
  const json = JSON.stringify(data, null, 2);

  return enqueue(async () => {
    if (Platform.OS === 'web') {
      getWebStorage().setItem(
        WEB_PREFIX + filename,
        json
      );

      return;
    }

    await FileSystem.writeAsStringAsync(
      getFilePath(filename),
      json
    );
  });
}

// REMOVE DATA

async function removeData(filename) {
  return enqueue(async () => {
    if (Platform.OS === 'web') {
      getWebStorage().removeItem(
        WEB_PREFIX + filename
      );

      return;
    }

    await FileSystem.deleteAsync(
      getFilePath(filename),
      { idempotent: true }
    );
  });
}

// NORMALIZE SETTINGS

export function normalizeSettings(data = {}) {
  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data)
  ) {
    return { ...DEFAULT_SETTINGS };
  }

  return {
    version: 2,

    darkMode: data.darkMode === true,

    fontSize: VALID_FONT_SIZES.includes(
      Number(data.fontSize)
    )
      ? Number(data.fontSize)
      : DEFAULT_SETTINGS.fontSize,

    paperColor: isValidPaperColor(
      data.paperColor
    )
      ? data.paperColor
      : DEFAULT_SETTINGS.paperColor,

    sortBy: VALID_SORT_OPTIONS.includes(
      data.sortBy
    )
      ? data.sortBy
      : DEFAULT_SETTINGS.sortBy,

    showLines: data.showLines !== false,

    autoSaveDraft: data.autoSaveDraft !== false,
  };
}

// LOAD SETTINGS

export async function loadSettings() {
  const raw = await readData(SETTINGS_FILE);

  if (raw === null) {
    return { ...DEFAULT_SETTINGS };
  }

  try {
    const data = JSON.parse(raw);

    return normalizeSettings(data);
  } catch (error) {
    console.warn(
      'settings.json không hợp lệ:',
      error.message
    );

    return { ...DEFAULT_SETTINGS };
  }
}

// SAVE SETTINGS

export async function saveSettings(settings) {
  const normalized = normalizeSettings(settings);

  await writeData(
    SETTINGS_FILE,
    normalized
  );

  return normalized;
}

// RESET SETTINGS

export async function resetSettings() {
  return saveSettings({
    ...DEFAULT_SETTINGS,
  });
}

// NORMALIZE DRAFT

export function normalizeDraft(data) {
  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data)
  ) {
    return null;
  }

  const title = typeof data.title === 'string'
    ? data.title.normalize('NFC')
    : '';

  const content = typeof data.content === 'string'
    ? data.content.normalize('NFC')
    : '';

  const noteId =
    typeof data.noteId === 'string' &&
    data.noteId.trim()
      ? data.noteId
      : null;

  const result = {
    version: 2,

    noteId,

    title,

    content,

    category: isValidCategory(data.category)
      ? data.category
      : 'personal',

    paperColor: isValidPaperColor(
      data.paperColor
    )
      ? data.paperColor
      : 'default',

    pinned: data.pinned === true,

    updatedAt: isValidDate(data.updatedAt)
      ? new Date(data.updatedAt).toISOString()
      : new Date().toISOString(),
  };

  // Không giữ bản nháp mới hoàn toàn rỗng.

  if (
    !result.noteId &&
    !result.title.trim() &&
    !result.content.trim()
  ) {
    return null;
  }

  return result;
}

// SAVE DRAFT

export async function saveDraft(draft) {
  const normalized = normalizeDraft({
    ...draft,
    updatedAt: new Date().toISOString(),
  });

  if (!normalized) {
    await clearDraft();

    return null;
  }

  await writeData(
    DRAFT_FILE,
    normalized
  );

  return normalized;
}

// LOAD DRAFT

export async function loadDraft() {
  const raw = await readData(DRAFT_FILE);

  if (raw === null) return null;

  try {
    return normalizeDraft(
      JSON.parse(raw)
    );
  } catch (error) {
    console.warn(
      'draft.json không hợp lệ:',
      error.message
    );

    return null;
  }
}

// CLEAR DRAFT

export async function clearDraft() {
  await removeData(DRAFT_FILE);

  return null;
}

// CHECK DRAFT

export async function hasDraft() {
  const draft = await loadDraft();

  return draft !== null;
}

// DRAFT INFORMATION

export async function getDraftInfo() {
  const draft = await loadDraft();

  if (!draft) return null;

  return {
    noteId: draft.noteId,

    title: draft.title || 'Chưa đặt tên',

    category: draft.category,

    paperColor: draft.paperColor,

    pinned: draft.pinned,

    updatedAt: draft.updatedAt,

    characters: draft.content.length,
  };
}