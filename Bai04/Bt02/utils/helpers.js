import { CATEGORIES } from '../constants/categories';

import {
  isValidPaperColor,
} from '../constants/paperColors';

// ==========================================
// KHOI NOTEBOOK - SIGNATURE EDITION
// Utility Functions
// ==========================================

// TẠO ID

export function generateId() {
  const time = Date.now()
    .toString(36)
    .toUpperCase();

  const random = Math.random()
    .toString(36)
    .slice(2, 9)
    .toUpperCase();

  return `NOTE-${time}-${random}`;
}

// KIỂM TRA NGÀY HỢP LỆ

export function isValidDate(value) {
  if (!value) return false;

  return !Number.isNaN(
    new Date(value).getTime()
  );
}

// ĐỊNH DẠNG NGÀY

export function formatDate(value) {
  if (!isValidDate(value)) {
    return 'Không xác định';
  }

  const date = new Date(value);

  const day = String(
    date.getDate()
  ).padStart(2, '0');

  const month = String(
    date.getMonth() + 1
  ).padStart(2, '0');

  return `${day}/${month}/${date.getFullYear()}`;
}

// ĐỊNH DẠNG NGÀY VÀ GIỜ

export function formatDateTime(value) {
  if (!isValidDate(value)) {
    return 'Không xác định';
  }

  const date = new Date(value);

  const hours = String(
    date.getHours()
  ).padStart(2, '0');

  const minutes = String(
    date.getMinutes()
  ).padStart(2, '0');

  return `${formatDate(value)} - ${hours}:${minutes}`;
}

// LỜI CHÀO THEO THỜI GIAN

export function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 11) return 'Chào buổi sáng';
  if (hour < 13) return 'Chào buổi trưa';
  if (hour < 18) return 'Chào buổi chiều';

  return 'Chào buổi tối';
}

// CHUẨN HÓA TIẾNG VIỆT

export function normalizeText(value = '') {
  return String(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

// KIỂM TRA DANH MỤC

export function isValidCategory(id) {
  return CATEGORIES.some(
    (item) => item.id === id
  );
}

// CHUYỂN ĐỔI GHI CHÚ V1 SANG V2

export function normalizeNote(note) {
  if (
    !note ||
    typeof note !== 'object' ||
    Array.isArray(note)
  ) {
    throw new Error(
      'Cấu trúc ghi chú không hợp lệ.'
    );
  }

  if (
    typeof note.id !== 'string' ||
    !note.id.trim()
  ) {
    throw new Error(
      'Ghi chú không có ID hợp lệ.'
    );
  }

  if (
    typeof note.title !== 'string' ||
    !note.title.trim()
  ) {
    throw new Error(
      'Ghi chú không có tiêu đề hợp lệ.'
    );
  }

  const now = new Date().toISOString();

  const updatedAt = isValidDate(note.updatedAt)
    ? new Date(note.updatedAt).toISOString()
    : isValidDate(note.createdAt)
      ? new Date(note.createdAt).toISOString()
      : now;

  const createdAt = isValidDate(note.createdAt)
    ? new Date(note.createdAt).toISOString()
    : updatedAt;

  return {
    ...note,

    id: note.id,

    title: note.title.normalize('NFC'),

    content: typeof note.content === 'string'
      ? note.content.normalize('NFC')
      : '',

    category: isValidCategory(note.category)
      ? note.category
      : 'other',

    createdAt,

    updatedAt,

    pinned: note.pinned === true,

    paperColor: isValidPaperColor(note.paperColor)
      ? note.paperColor
      : 'default',

    deletedAt: isValidDate(note.deletedAt)
      ? new Date(note.deletedAt).toISOString()
      : null,
  };
}

// CHUẨN HÓA DANH SÁCH GHI CHÚ

export function normalizeNotes(notes) {
  if (!Array.isArray(notes)) {
    throw new Error(
      'Dữ liệu ghi chú phải là một mảng.'
    );
  }

  const result = notes.map(normalizeNote);

  const ids = new Set();

  for (const note of result) {
    if (ids.has(note.id)) {
      throw new Error(
        `Phát hiện ID trùng lặp: ${note.id}`
      );
    }

    ids.add(note.id);
  }

  return result;
}

// TẠO GHI CHÚ MỚI

export function createNote(data) {
  const now = new Date().toISOString();

  return normalizeNote({
    id: generateId(),

    title: String(data.title || '').trim(),

    content: String(data.content || '').trim(),

    category: data.category || 'personal',

    createdAt: now,

    updatedAt: now,

    pinned: data.pinned === true,

    paperColor: data.paperColor || 'default',

    deletedAt: null,
  });
}

// CẬP NHẬT GHI CHÚ

export function updateNote(note, changes) {
  return normalizeNote({
    ...note,
    ...changes,

    id: note.id,

    createdAt: note.createdAt || note.updatedAt,

    updatedAt: new Date().toISOString(),
  });
}

// TÌM KIẾM GHI CHÚ

export function searchNotes(notes, keyword = '') {
  const query = normalizeText(keyword);

  if (!query) return [...notes];

  return notes.filter((note) => {
    const category = CATEGORIES.find(
      (item) => item.id === note.category
    );

    const searchable = normalizeText(
      `${note.id} ${note.title} ${note.content} ${
        category?.name || ''
      }`
    );

    return searchable.includes(query);
  });
}

// CÁC KIỂU SẮP XẾP

export const SORT_OPTIONS = [
  {
    id: 'newest',
    name: 'Mới nhất',
    icon: 'arrow-down-outline',
  },
  {
    id: 'oldest',
    name: 'Cũ nhất',
    icon: 'arrow-up-outline',
  },
  {
    id: 'az',
    name: 'Tiêu đề A-Z',
    icon: 'text-outline',
  },
  {
    id: 'za',
    name: 'Tiêu đề Z-A',
    icon: 'text-outline',
  },
  {
    id: 'pinned',
    name: 'Đã ghim trước',
    icon: 'pin-outline',
  },
];

// SẮP XẾP GHI CHÚ

export function sortNotes(
  notes,
  sortBy = 'newest'
) {
  return [...notes].sort((a, b) => {
    const dateA = new Date(
      a.updatedAt
    ).getTime() || 0;

    const dateB = new Date(
      b.updatedAt
    ).getTime() || 0;

    switch (sortBy) {
      case 'oldest':
        return dateA - dateB;

      case 'az':
        return a.title.localeCompare(
          b.title,
          'vi'
        );

      case 'za':
        return b.title.localeCompare(
          a.title,
          'vi'
        );

      case 'pinned':
        return (
          Number(!!b.pinned)
          - Number(!!a.pinned)
        ) || dateB - dateA;

      case 'newest':
      default:
        return dateB - dateA;
    }
  });
}

// LỌC GHI CHÚ ĐANG HOẠT ĐỘNG

export function getActiveNotes(notes) {
  return notes.filter(
    (note) => !note.deletedAt
  );
}

// LẤY GHI CHÚ TRONG THÙNG RÁC

export function getTrashNotes(notes) {
  return notes
    .filter((note) => !!note.deletedAt)
    .sort(
      (a, b) =>
        new Date(b.deletedAt).getTime()
        - new Date(a.deletedAt).getTime()
    );
}

// CHUYỂN GHI CHÚ VÀO THÙNG RÁC

export function moveToTrash(note) {
  return updateNote(note, {
    deletedAt: new Date().toISOString(),
  });
}

// KHÔI PHỤC GHI CHÚ

export function restoreFromTrash(note) {
  return updateNote(note, {
    deletedAt: null,
  });
}

// SAO CHÉP GHI CHÚ

export function duplicateNote(note) {
  return createNote({
    title: `${note.title} (Bản sao)`,

    content: note.content,

    category: note.category,

    paperColor: note.paperColor,

    pinned: false,
  });
}

// ĐẾM SỐ TỪ

export function countWords(value = '') {
  const text = String(value).trim();

  return text
    ? text.split(/\s+/).length
    : 0;
}

// KIỂM TRA NGÀY HÔM NAY

export function isToday(value) {
  if (!isValidDate(value)) return false;

  return formatDate(value)
    === formatDate(new Date());
}

// THỐNG KÊ NÂNG CAO

export function getNoteStatistics(notes) {
  const active = getActiveNotes(notes);

  const totalWords = active.reduce(
    (total, note) =>
      total + countWords(note.content),
    0
  );

  const totalCharacters = active.reduce(
    (total, note) =>
      total + note.content.length,
    0
  );

  const categoryStats = CATEGORIES.map(
    (category) => ({
      ...category,

      count: active.filter(
        (note) => note.category === category.id
      ).length,
    })
  );

  return {
    total: active.length,

    pinned: active.filter(
      (note) => note.pinned
    ).length,

    trash: getTrashNotes(notes).length,

    today: active.filter(
      (note) => isToday(note.createdAt)
    ).length,

    updatedToday: active.filter(
      (note) => isToday(note.updatedAt)
    ).length,

    totalWords,

    totalCharacters,

    categoryStats,
  };
}