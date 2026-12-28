export const COLORS = {
  light: {
    background: '#F7F5EF',
    surface: '#FFFFFF',
    surfaceAlt: '#EAE7DF',
    text: '#17283E',
    secondary: '#657184',
    border: '#D7D7D0',
    primary: '#17283E',
    accent: '#F5D77E',
    success: '#53794B',
    danger: '#C94C4C',
    onPrimary: '#FFFFFF',
  },

  dark: {
    background: '#101C2B',
    surface: '#1C2D42',
    surfaceAlt: '#26394F',
    text: '#F7F5EF',
    secondary: '#A8B5C6',
    border: '#35465C',
    primary: '#F5D77E',
    accent: '#F5D77E',
    success: '#A5C69C',
    danger: '#FF7777',
    onPrimary: '#17283E',
  },
};

export const CATEGORIES = [
  {
    name: 'Học tập',
    icon: 'school-outline',
    color: '#F5D77E',
    background: '#FBEDBD',
    ink: '#72581F',
  },
  {
    name: 'Cá nhân',
    icon: 'person-outline',
    color: '#B5C9DF',
    background: '#E0E7EF',
    ink: '#405B78',
  },
  {
    name: 'Công việc',
    icon: 'briefcase-outline',
    color: '#B5C9A4',
    background: '#E2E8D9',
    ink: '#4C6740',
  },
  {
    name: 'Ý tưởng',
    icon: 'bulb-outline',
    color: '#D9B9A3',
    background: '#EADDD1',
    ink: '#805C44',
  },
];

export const STUDENT = {
  name: 'Lê Ngọc Khôi',
  id: 'CDCNTT18B16',
  app: 'Khoi Notes',
  edition: 'MODERN EDITORIAL',
  version: '2.0.0',
  slogan: 'Write it. Remember it.',
};

export const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 11)
    return 'Chào buổi sáng, Khôi!';

  if (hour < 13)
    return 'Chào buổi trưa, Khôi!';

  if (hour < 18)
    return 'Chào buổi chiều, Khôi!';

  return 'Chào buổi tối, Khôi!';
};

export const formatDate = (date) => {
  if (!date) return '';

  const value = new Date(date);

  if (Number.isNaN(value.getTime())) {
    return '';
  }

  return value.toLocaleDateString('vi-VN');
};

// Hiển thị thời gian thông minh
export const formatRelativeTime = (date) => {
  if (!date) return '';

  const now = new Date();
  const target = new Date(date);

  if (Number.isNaN(target.getTime())) {
    return '';
  }

  const seconds = Math.floor(
    (now.getTime() - target.getTime()) / 1000
  );

  if (seconds < 0) {
    return formatDate(date);
  }

  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (seconds < 60) {
    return 'Vừa xong';
  }

  if (minutes < 60) {
    return `${minutes} phút trước`;
  }

  if (
    hours < 24 &&
    now.toDateString() === target.toDateString()
  ) {
    return `${hours} giờ trước`;
  }

  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);

  if (now.toDateString() === target.toDateString()) {
    return 'Hôm nay';
  }

  if (
    yesterday.toDateString() === target.toDateString()
  ) {
    return 'Hôm qua';
  }

  return formatDate(date);
};