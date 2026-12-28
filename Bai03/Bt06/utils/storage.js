import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  NOTES: '@khoi_notes/notes',
  DRAFT: '@khoi_notes/draft',
  THEME: '@khoi_notes/theme',
};

export const saveNotes = async (notes) => {
  await AsyncStorage.setItem(
    KEYS.NOTES,
    JSON.stringify(notes)
  );
};

export const loadNotes = async () => {
  const data = await AsyncStorage.getItem(KEYS.NOTES);
  return data ? JSON.parse(data) : [];
};

export const saveDraft = async (draft) => {
  await AsyncStorage.setItem(
    KEYS.DRAFT,
    JSON.stringify(draft)
  );
};

export const loadDraft = async () => {
  const data = await AsyncStorage.getItem(KEYS.DRAFT);
  return data ? JSON.parse(data) : null;
};

export const clearDraft = async () => {
  await AsyncStorage.removeItem(KEYS.DRAFT);
};

export const saveTheme = async (theme) => {
  await AsyncStorage.setItem(KEYS.THEME, theme);
};

export const loadTheme = async () => {
  const theme = await AsyncStorage.getItem(KEYS.THEME);
  return theme === 'dark' ? 'dark' : 'light';
};