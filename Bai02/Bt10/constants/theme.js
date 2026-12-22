// KHOI STUDIO. | Lê Ngọc Khôi - CDCNTT18B16
export const COLORS = {
  background: '#F7F4EE', surface: '#FFFFFF', primary: '#52664B',
  secondary: '#DED3C5', accent: '#DCE6D2', text: '#30372D',
  textLight: '#696D65', border: '#E5DED4', danger: '#A04444',
  success: '#52664B', white: '#FFFFFF', gold: '#A87739',
};
export const BRAND = {
  name: 'KHOI STUDIO.', slogan: 'Everyday wear, effortless style.',
  collection: 'SEOUL COLLECTION 2026', author: 'Lê Ngọc Khôi',
  studentId: 'CDCNTT18B16', version: '2.0 · Premium Edition',
};
export const SPACING = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
export const RADIUS = { sm: 8, md: 14, lg: 20, xl: 28 };
export const formatPrice = (price) =>
  String(Math.round(price)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' ₫';