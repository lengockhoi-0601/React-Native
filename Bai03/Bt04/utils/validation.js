import { EMPTY_PROFILE, FIELDS } from '../constants/profile';

const MAX_AVATAR_LENGTH = 400000;
const AVATAR_PATTERN = /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/;

export function validAvatar(value) {
  return typeof value === 'string' && value.length <= MAX_AVATAR_LENGTH && AVATAR_PATTERN.test(value);
}

export function normalizeProfile(value = {}) {
  value = value && typeof value === 'object' ? value : {};
  const result = { ...EMPTY_PROFILE };
  FIELDS.forEach(({ key }) => {
    result[key] = typeof value[key] === 'string' ? value[key].trim() : '';
  });
  result.avatar = validAvatar(value.avatar) ? value.avatar : '';
  return result;
}

export function splitHobbies(value = '') {
  const seen = new Set();
  return value.split(/[,;\n]+/).map(x => x.trim()).filter(x => {
    const key = x.toLocaleLowerCase('vi');
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function validateProfile(profile) {
  const p = normalizeProfile(profile);
  const errors = {};
  FIELDS.forEach(({ key, label, maxLength }) => {
    if (!p[key]) errors[key] = 'Vui lòng nhập ' + label.toLowerCase() + '.';
    else if (p[key].length > maxLength) errors[key] = 'Tối đa ' + maxLength + ' ký tự.';
  });
  if (p.email && !errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) {
    errors.email = 'Email không đúng định dạng.';
  }
  if (p.hobbies && !errors.hobbies && !splitHobbies(p.hobbies).length) {
    errors.hobbies = 'Vui lòng nhập ít nhất một sở thích.';
  }
  return errors;
}

export function getCompletion(profile) {
  const errors = validateProfile(profile);
  const total = FIELDS.length;
  const completed = total - Object.keys(errors).length;
  return { completed, total, percentage: Math.round(completed / total * 100) };
}

export function sameProfile(a, b) {
  const left = normalizeProfile(a || {});
  const right = normalizeProfile(b || {});
  return Object.keys(EMPTY_PROFILE).every(key => left[key] === right[key]);
}

export function formatDate(value) {
  if (!value) return 'Chưa có';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return 'Chưa có';
  const pad = n => String(n).padStart(2, '0');
  return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear()
    + ' · ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
}

export function getInitials(name = '') {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return words.length ? (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase() : 'K';
}