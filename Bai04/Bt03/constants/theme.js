
export const lightTheme = {
  background: '#F7F5EF',
  surface: '#FFFFFF',
  primary: '#2454C6',
  secondary: '#C6A66B',
  primarySoft: '#E8EFFD',
  text: '#142B50',
  muted: '#64748B',
  border: '#E1DDD2',
  success: '#16765D',
  warning: '#94600E',
  danger: '#C33C4D',
  purple: '#7153A1',
  navy: '#142B50',
  gold: '#DCC18B',
  goldText: '#80612D',
  goldSoft: '#F6EDDA',
  nav: '#142B50',
  navMuted: '#B8C4D8',
  onPrimary: '#FFFFFF',
  gradient: ['#142B50', '#234777'],
};

export const darkTheme = {
  background: '#0D1729',
  surface: '#16263D',
  primary: '#A8C2FF',
  secondary: '#DCC18B',
  primarySoft: '#233C64',
  text: '#F5F3ED',
  muted: '#B5C2D5',
  border: '#2B405E',
  success: '#77DEB4',
  warning: '#F3CB78',
  danger: '#FF9BA5',
  purple: '#CAB8FF',
  navy: '#101F36',
  gold: '#DCC18B',
  goldText: '#DCC18B',
  goldSoft: '#394033',
  nav: '#101F36',
  navMuted: '#B8C4D8',
  onPrimary: '#142B50',
  gradient: ['#10213B', '#244778'],
};

export const getTheme = dark =>
  dark ? darkTheme : lightTheme;

export const getGrade = score => {
  if (score >= 9) return 'Xuất sắc';
  if (score >= 8) return 'Giỏi';
  if (score >= 6.5) return 'Khá';
  if (score >= 5) return 'Trung bình';
  return 'Yếu';
};

export const gradeColor = (score, t) => {
  if (score >= 9) return t.purple;
  if (score >= 8) return t.success;
  if (score >= 6.5) return t.primary;
  if (score >= 5) return t.warning;
  return t.danger;
};
