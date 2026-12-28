import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';

import {
  normalizeNotes,
  isValidCategory,
  isValidDate,
} from '../utils/helpers';

const NOTES_FILE = 'notes.json';
const BACKUP_FILE = 'notes_backup.json';
const VERSION = 2;

const KEYS = {
  [NOTES_FILE]: 'khoi_notebook_notes',
  [BACKUP_FILE]: 'khoi_notebook_backup',
};

export const storageName = Platform.OS === 'web'
  ? 'Web Local Storage'
  : 'Expo File System';

function webStorage() {
  if (typeof globalThis.localStorage === 'undefined') {
    throw new Error(
      'Trình duyệt không hỗ trợ Local Storage.'
    );
  }

  return globalThis.localStorage;
}

function filePath(filename) {
  if (!FileSystem.documentDirectory) {
    throw new Error(
      'Không tìm thấy thư mục lưu trữ.'
    );
  }

  return FileSystem.documentDirectory + filename;
}

async function readFile(filename) {
  if (Platform.OS === 'web') {
    const storage = webStorage();

    const current = storage.getItem(
      KEYS[filename]
    );

    return current !== null
      ? current
      : storage.getItem(
          'khoi-notebook:' + filename
        );
  }

  const path = filePath(filename);

  const info = await FileSystem.getInfoAsync(
    path
  );

  if (!info.exists) return null;

  return FileSystem.readAsStringAsync(path);
}

async function writeFile(filename, data) {
  const raw = JSON.stringify(
    data,
    null,
    2
  );

  if (Platform.OS === 'web') {
    webStorage().setItem(
      KEYS[filename],
      raw
    );

    return;
  }

  await FileSystem.writeAsStringAsync(
    filePath(filename),
    raw
  );
}

function parseJSON(raw, label) {
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error(
      label + ' không đúng định dạng JSON.'
    );
  }
}

function checkedNotes(notes) {
  if (!Array.isArray(notes)) {
    throw new Error(
      'Dữ liệu phải là danh sách ghi chú.'
    );
  }

  for (const note of notes) {
    if (
      !note ||
      typeof note.content !== 'string' ||
      !isValidCategory(note.category) ||
      !isValidDate(note.updatedAt)
    ) {
      throw new Error(
        'Ghi chú thiếu nội dung, danh mục hoặc ngày cập nhật hợp lệ.'
      );
    }
  }

  return normalizeNotes(notes);
}

function extractNotes(data) {
  if (Array.isArray(data)) {
    return checkedNotes(data);
  }

  if (
    !data ||
    typeof data !== 'object' ||
    !Array.isArray(data.notes)
  ) {
    throw new Error(
      'Cấu trúc dữ liệu ghi chú không hợp lệ.'
    );
  }

  if (
    data.version != null &&
    (
      !Number.isInteger(data.version) ||
      data.version < 1 ||
      data.version > VERSION
    )
  ) {
    throw new Error(
      'Phiên bản dữ liệu không được hỗ trợ.'
    );
  }

  return checkedNotes(data.notes);
}

// ĐỌC GHI CHÚ

export async function loadNotes() {
  const raw = await readFile(NOTES_FILE);

  if (raw === null) {
    await saveNotes([]);
    return [];
  }

  return extractNotes(
    parseJSON(raw, NOTES_FILE)
  );
}

// LƯU GHI CHÚ

export async function saveNotes(notes) {
  const normalized = checkedNotes(notes);

  await writeFile(NOTES_FILE, {
    version: VERSION,
    updatedAt: new Date().toISOString(),
    notes: normalized,
  });

  return normalized;
}

// THÔNG TIN BẢN SAO LƯU

function backupMetadata(
  notes,
  backupAt,
  version = VERSION
) {
  return {
    version,
    backupAt,
    count: notes.length,

    activeCount: notes.filter(
      n => !n.deletedAt
    ).length,

    trashCount: notes.filter(
      n => !!n.deletedAt
    ).length,
  };
}

// SAO LƯU

export async function backupNotes(notes) {
  const normalized = checkedNotes(notes);

  const data = {
    app: 'Khoi Notebook',
    edition: 'Signature Edition',

    ...backupMetadata(
      normalized,
      new Date().toISOString()
    ),

    notes: normalized,
  };

  await writeFile(
    BACKUP_FILE,
    data
  );

  return data;
}

async function readBackup() {
  const raw = await readFile(BACKUP_FILE);

  if (raw === null) return null;

  const data = parseJSON(
    raw,
    BACKUP_FILE
  );

  const notes = extractNotes(data);

  return {
    ...backupMetadata(
      notes,
      data.backupAt ||
      data.createdAt ||
      data.updatedAt ||
      null,
      data.version || 1
    ),

    notes,
  };
}

export async function getBackupInfo() {
  const backup = await readBackup();

  if (!backup) return null;

  const { notes, ...info } = backup;

  return info;
}

// KHÔI PHỤC

export async function restoreNotes() {
  const backup = await readBackup();

  if (!backup) {
    throw new Error(
      'Chưa tìm thấy bản sao lưu.'
    );
  }

  return saveNotes(backup.notes);
}

// XÓA TOÀN BỘ GHI CHÚ
// Không xóa bản sao lưu

export async function clearNotes() {
  return saveNotes([]);
}

// XUẤT JSON

export function exportNotesJSON(notes) {
  const normalized = checkedNotes(notes);

  return JSON.stringify({
    app: 'Khoi Notebook',
    edition: 'Signature Edition',
    version: VERSION,
    exportedAt: new Date().toISOString(),
    count: normalized.length,
    notes: normalized,
  }, null, 2);
}

// NHẬP JSON

export async function importNotesJSON(
  raw,
  mode = 'merge'
) {
  if (
    typeof raw !== 'string' ||
    !raw.trim()
  ) {
    throw new Error(
      'Vui lòng nhập JSON.'
    );
  }

  if (
    !['merge', 'replace'].includes(mode)
  ) {
    throw new Error(
      'Chế độ nhập không hợp lệ.'
    );
  }

  const imported = extractNotes(
    parseJSON(raw, 'Dữ liệu nhập')
  );

  if (mode === 'replace') {
    return saveNotes(imported);
  }

  const current = await loadNotes();

  const merged = new Map(
    current.map(
      note => [note.id, note]
    )
  );

  for (const note of imported) {
    const existing = merged.get(note.id);

    if (
      !existing ||
      new Date(note.updatedAt).getTime() >
      new Date(existing.updatedAt).getTime()
    ) {
      merged.set(note.id, note);
    }
  }

  return saveNotes(
    [...merged.values()]
  );
}

// KHÔI PHỤC DỮ LIỆU V1 TRÊN WEB

export async function readLegacyWebNotes() {
  if (Platform.OS !== 'web') {
    return [];
  }

  const raw = webStorage().getItem(
    'khoi-notebook:' + NOTES_FILE
  );

  if (raw === null) return [];

  return extractNotes(
    parseJSON(raw, 'Dữ liệu V1')
  );
}