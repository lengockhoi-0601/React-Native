
import { initDatabase, getStudents } from './database';

// Chuẩn hóa tiếng Việt có dấu thành không dấu
export function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .trim()
    .replace(/\s+/g, ' ');
}

// Tìm kiếm và sắp xếp sinh viên
export async function searchStudents(
  keyword = '',
  classId = null,
  sort = 'name'
) {
  const rows = await getStudents('', classId, 'name');
  const query = normalizeText(keyword);

  const result = rows.filter(student =>
    normalizeText(student.code).includes(query) ||
    normalizeText(student.fullname).includes(query)
  );

  let collator;

  try {
    collator = new Intl.Collator('vi', {
      sensitivity: 'variant',
    });
  } catch {
    collator = null;
  }

  const compare = (a, b) => collator
    ? collator.compare(a.fullname, b.fullname)
    : normalizeText(a.fullname)
        .localeCompare(normalizeText(b.fullname));

  return result.sort((a, b) => {
    let order;

    switch (sort) {
      case 'name_desc':
        order = compare(b, a);
        break;

      case 'score':
        order = Number(b.score) - Number(a.score);
        break;

      case 'score_asc':
        order = Number(a.score) - Number(b.score);
        break;

      case 'newest':
        order = b.id - a.id;
        break;

      default:
        order = compare(a, b);
    }

    return order || a.id - b.id;
  });
}

// Lưu giao diện sáng/tối bằng SQLite
const THEME_KEY = 'university_elite_theme';

export async function readTheme() {
  const db = await initDatabase();

  const row = await db.getFirstAsync(
    'SELECT value FROM app_meta WHERE key = ?',
    [THEME_KEY]
  );

  return row?.value === 'dark';
}

export async function writeTheme(dark) {
  const db = await initDatabase();

  await db.runAsync(
    'INSERT OR REPLACE INTO app_meta (key, value) VALUES (?, ?)',
    [THEME_KEY, dark ? 'dark' : 'light']
  );
}
