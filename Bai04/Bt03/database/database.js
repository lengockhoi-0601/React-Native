
import * as SQLite from 'expo-sqlite';
import { classes, students } from './seedData';

let db;
let initialization;

export function initDatabase() {
  if (!initialization) {
    initialization = initialize().catch((error) => {
      initialization = null;
      throw error;
    });
  }
  return initialization;
}

async function initialize() {
  db = await SQLite.openDatabaseAsync('StudentApp.db');

  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS classes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE COLLATE NOCASE
    );

    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      class_id INTEGER NOT NULL,
      code TEXT NOT NULL UNIQUE COLLATE NOCASE,
      fullname TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      score REAL NOT NULL CHECK(score BETWEEN 0 AND 10),
      FOREIGN KEY(class_id)
        REFERENCES classes(id)
        ON DELETE RESTRICT
    );

    CREATE TABLE IF NOT EXISTS app_meta (
      key TEXT PRIMARY KEY,
      value TEXT
    );
  `);

  await db.withTransactionAsync(async () => {
    const seeded = await db.getFirstAsync(
      'SELECT value FROM app_meta WHERE key = ?',
      ['seeded']
    );

    if (!seeded) {
      for (const item of classes) {
        await db.runAsync(
          'INSERT INTO classes (id, name) VALUES (?, ?)',
          [item.id, item.name]
        );
      }

      for (const item of students) {
        await db.runAsync(
          `INSERT INTO students
          (class_id, code, fullname, email, phone, score)
          VALUES (?, ?, ?, ?, ?, ?)`,
          [
            item.class_id,
            item.code,
            item.fullname,
            item.email,
            item.phone,
            item.score,
          ]
        );
      }

      await db.runAsync(
        'INSERT INTO app_meta (key, value) VALUES (?, ?)',
        ['seeded', 'true']
      );
    }
  });

  return db;
}

async function connection() {
  return await initDatabase();
}

// ==================== CLASSES ====================

export async function getClasses() {
  const database = await connection();

  return database.getAllAsync(`
    SELECT c.*,
      COUNT(s.id) AS student_count,
      COALESCE(AVG(s.score), 0) AS average_score
    FROM classes c
    LEFT JOIN students s ON c.id = s.class_id
    GROUP BY c.id
    ORDER BY c.name ASC
  `);
}

export async function saveClass(name, id = null) {
  const database = await connection();
  const value = name.trim();

  if (!value) {
    throw new Error('Vui lòng nhập tên lớp.');
  }

  const duplicate = await database.getFirstAsync(
    `SELECT id FROM classes
     WHERE name = ? COLLATE NOCASE AND id != ?`,
    [value, id ?? -1]
  );

  if (duplicate) {
    throw new Error('Tên lớp đã tồn tại.');
  }

  if (id !== null) {
    return database.runAsync(
      'UPDATE classes SET name = ? WHERE id = ?',
      [value, id]
    );
  }

  return database.runAsync(
    'INSERT INTO classes (name) VALUES (?)',
    [value]
  );
}

export async function deleteClass(id) {
  const database = await connection();

  const result = await database.getFirstAsync(
    'SELECT COUNT(*) AS total FROM students WHERE class_id = ?',
    [id]
  );

  if (result.total > 0) {
    throw new Error(
      'Lớp vẫn còn sinh viên. Hãy chuyển hoặc xóa sinh viên trước.'
    );
  }

  return database.runAsync(
    'DELETE FROM classes WHERE id = ?',
    [id]
  );
}

// ==================== STUDENTS ====================

export async function getStudents(
  keyword = '',
  classId = null,
  sort = 'name'
) {
  const database = await connection();

  const orders = {
    name: 's.fullname COLLATE NOCASE ASC',
    name_desc: 's.fullname COLLATE NOCASE DESC',
    score: 's.score DESC',
    score_asc: 's.score ASC',
    newest: 's.id DESC',
  };

  const order = orders[sort] || orders.name;
  const search = `%${keyword.trim()}%`;

  return database.getAllAsync(
    `SELECT s.*, c.name AS class_name
     FROM students s
     JOIN classes c ON s.class_id = c.id
     WHERE (s.code LIKE ? OR s.fullname LIKE ?)
       AND (? IS NULL OR s.class_id = ?)
     ORDER BY ${order}, s.id ASC`,
    [search, search, classId, classId]
  );
}

export async function saveStudent(student) {
  const database = await connection();

  const code = student.code.trim().toUpperCase();
  const fullname = student.fullname.trim();
  const email = student.email.trim();
  const phone = student.phone.trim();
  const score = Number(student.score);

  if (!code || !fullname) {
    throw new Error('Vui lòng nhập mã và họ tên sinh viên.');
  }

  if (!student.class_id) {
    throw new Error('Vui lòng chọn lớp học.');
  }

  if (
    String(student.score).trim() === '' ||
    !Number.isFinite(score) ||
    score < 0 ||
    score > 10
  ) {
    throw new Error('Điểm phải nằm trong khoảng từ 0 đến 10.');
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Email không hợp lệ.');
  }

  if (phone && !/^\d{10,11}$/.test(phone)) {
    throw new Error('Số điện thoại phải có 10 hoặc 11 chữ số.');
  }

  const duplicate = await database.getFirstAsync(
    'SELECT id FROM students WHERE code = ? AND id != ?',
    [code, student.id ?? -1]
  );

  if (duplicate) {
    throw new Error('Mã sinh viên đã tồn tại.');
  }

  const params = [
    student.class_id,
    code,
    fullname,
    email,
    phone,
    score,
  ];

  if (student.id != null) {
    return database.runAsync(
      `UPDATE students SET
       class_id = ?, code = ?, fullname = ?,
       email = ?, phone = ?, score = ?
       WHERE id = ?`,
      [...params, student.id]
    );
  }

  return database.runAsync(
    `INSERT INTO students
     (class_id, code, fullname, email, phone, score)
     VALUES (?, ?, ?, ?, ?, ?)`,
    params
  );
}

export async function deleteStudent(id) {
  const database = await connection();

  return database.runAsync(
    'DELETE FROM students WHERE id = ?',
    [id]
  );
}

// ==================== STATISTICS ====================

export async function getStatistics() {
  const database = await connection();

  const summary = await database.getFirstAsync(`
    SELECT
      COUNT(*) AS total_students,
      COALESCE(AVG(score), 0) AS average_score,
      COALESCE(SUM(CASE WHEN score >= 8 THEN 1 ELSE 0 END), 0)
        AS excellent_students,
      COALESCE(MAX(score), 0) AS highest_score
    FROM students
  `);

  const classStats = await getClasses();

  const grades = await database.getFirstAsync(`
    SELECT
      COALESCE(SUM(CASE WHEN score >= 9 THEN 1 ELSE 0 END), 0)
        AS excellent,
      COALESCE(SUM(CASE WHEN score >= 8 AND score < 9 THEN 1 ELSE 0 END), 0)
        AS good,
      COALESCE(SUM(CASE WHEN score >= 6.5 AND score < 8 THEN 1 ELSE 0 END), 0)
        AS fair,
      COALESCE(SUM(CASE WHEN score >= 5 AND score < 6.5 THEN 1 ELSE 0 END), 0)
        AS average,
      COALESCE(SUM(CASE WHEN score < 5 THEN 1 ELSE 0 END), 0)
        AS weak
    FROM students
  `);

  return {
    ...summary,
    total_classes: classStats.length,
    classStats,
    grades,
  };
}
