import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEFAULT_PREFERENCES, PALETTES } from '../constants/theme';
import { normalizeProfile, validateProfile } from './validation';

// Giữ nguyên key V1 để nâng cấp mà không làm mất hồ sơ cũ.
export const PROFILE_KEY = '@khoi_identity_profile';
export const PREFERENCES_KEY = '@khoi_profileapp_preferences_v2';

const validDate = value => typeof value === 'string' && !Number.isNaN(new Date(value).getTime());

export async function loadProfile() {
  const raw = await AsyncStorage.getItem(PROFILE_KEY);
  if (raw === null) return null;
  const data = JSON.parse(raw);
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid profile');
  return {
    ...normalizeProfile(data),
    createdAt: validDate(data.createdAt) ? data.createdAt : null,
    updatedAt: validDate(data.updatedAt) ? data.updatedAt : null,
  };
}

export async function saveProfile(profile, previous = null) {
  const clean = normalizeProfile(profile);
  if (Object.keys(validateProfile(clean)).length) throw new Error('Invalid profile');
  const now = new Date().toISOString();
  const data = {
    ...clean,
    createdAt: previous ? (previous.createdAt || null) : now,
    updatedAt: now,
  };
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(data));
  return data;
}

export async function deleteProfile() {
  await AsyncStorage.removeItem(PROFILE_KEY);
}

export async function loadPreferences() {
  const raw = await AsyncStorage.getItem(PREFERENCES_KEY);
  if (!raw) return { ...DEFAULT_PREFERENCES };
  const p = JSON.parse(raw);
  return {
    mode: p?.mode === 'dark' ? 'dark' : 'light',
    palette: Object.prototype.hasOwnProperty.call(PALETTES, p?.palette) ? p.palette : 'violet',
  };
}

export async function savePreferences(preferences) {
  await AsyncStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
}