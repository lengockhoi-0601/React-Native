import AsyncStorage from
  '@react-native-async-storage/async-storage';

import {
  DEFAULT_SETTINGS,
} from '../constants/settings';

const STORAGE_KEY = '@SettingsApp/khoi/1';

// Hàng đợi giúp các lần lưu thực hiện đúng thứ tự.
let writeQueue = Promise.resolve();

// Kiểm tra họ tên.
export const isValidName = (name) => {
  return name.trim().length > 0;
};

// Kiểm tra định dạng email.
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return regex.test(email.trim());
};

// Lưu cấu hình.
export const saveSettings = (settings) => {
  const data = {
    ...settings,
    updatedAt: new Date().toISOString(),
  };

  const operation = writeQueue.then(async () => {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(data)
    );

    return data;
  });

  writeQueue = operation.catch(() => {});

  return operation;
};

// Đọc dữ liệu đã lưu.
export const loadSettings = async () => {
  await writeQueue;

  const result = await AsyncStorage.getItem(
    STORAGE_KEY
  );

  if (result === null) {
    return { ...DEFAULT_SETTINGS };
  }

  const data = JSON.parse(result);

  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data)
  ) {
    throw new Error('Invalid storage data');
  }

  return {
    name:
      typeof data.name === 'string' &&
      isValidName(data.name)
        ? data.name
        : DEFAULT_SETTINGS.name,

    email:
      typeof data.email === 'string' &&
      isValidEmail(data.email)
        ? data.email
        : DEFAULT_SETTINGS.email,

    dark:
      typeof data.dark === 'boolean'
        ? data.dark
        : false,

    english:
      typeof data.english === 'boolean'
        ? data.english
        : false,

    size:
      [0, 1, 2].includes(data.size)
        ? data.size
        : 1,

    notify:
      typeof data.notify === 'boolean'
        ? data.notify
        : true,

    updatedAt:
      typeof data.updatedAt === 'string' &&
      !Number.isNaN(Date.parse(data.updatedAt))
        ? data.updatedAt
        : null,
  };
};

// Khôi phục mặc định.
export const resetSettings = async () => {
  return saveSettings({ ...DEFAULT_SETTINGS });
};

// Định dạng ngày giờ.
export const formatDateTime = (value) => {
  if (!value) return '--';

  const date = new Date(value);

  const pad = (number) =>
    String(number).padStart(2, '0');

  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1);
  const year = date.getFullYear();

  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());

  return `${hours}:${minutes} • ${day}/${month}/${year}`;
};