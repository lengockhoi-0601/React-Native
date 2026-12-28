// ==========================================
// KHOI NOTEBOOK - SIGNATURE EDITION
// Paper Color Collection
// ==========================================

export const PAPER_COLORS = [
  {
    id: 'default',
    name: 'Nguyên bản',
    english: 'Original Paper',
    light: '#FFFCF2',
    dark: '#292D32',
    lineLight: '#D8DFE6',
    lineDark: '#404852',
    accent: '#405C78',
  },
  {
    id: 'white',
    name: 'Trắng tinh',
    english: 'Pure White',
    light: '#FFFFFF',
    dark: '#303236',
    lineLight: '#E1E5EA',
    lineDark: '#484C52',
    accent: '#7C8794',
  },
  {
    id: 'vintage',
    name: 'Vintage',
    english: 'Vintage Paper',
    light: '#F2E5CB',
    dark: '#393328',
    lineLight: '#D9C9AB',
    lineDark: '#51483A',
    accent: '#A58B5C',
  },
  {
    id: 'sakura',
    name: 'Hồng Sakura',
    english: 'Sakura Pink',
    light: '#F9E4E8',
    dark: '#3D2C34',
    lineLight: '#E7C7D1',
    lineDark: '#59404D',
    accent: '#C27A96',
  },
  {
    id: 'ocean',
    name: 'Xanh biển',
    english: 'Ocean Blue',
    light: '#E5EEF8',
    dark: '#293747',
    lineLight: '#C4D5E9',
    lineDark: '#3D5065',
    accent: '#638CB5',
  },
  {
    id: 'sage',
    name: 'Xanh Sage',
    english: 'Sage Green',
    light: '#E4EDE0',
    dark: '#2B392E',
    lineLight: '#CADBC5',
    lineDark: '#405343',
    accent: '#759775',
  },
  {
    id: 'lavender',
    name: 'Lavender',
    english: 'Lavender Mist',
    light: '#ECE5F5',
    dark: '#352D43',
    lineLight: '#D7C8E8',
    lineDark: '#4D405E',
    accent: '#9C82BB',
  },
  {
    id: 'coffee',
    name: 'Cà phê',
    english: 'Coffee Paper',
    light: '#E8D8C7',
    dark: '#3B3029',
    lineLight: '#D3BFA9',
    lineDark: '#564438',
    accent: '#A17D60',
  },
];

// Tìm màu giấy theo ID
export function getPaperColor(id = 'default') {
  return (
    PAPER_COLORS.find((item) => item.id === id)
    || PAPER_COLORS[0]
  );
}

// Kiểm tra màu giấy hợp lệ
export function isValidPaperColor(id) {
  return PAPER_COLORS.some(
    (item) => item.id === id
  );
}

// Lấy màu tương ứng với Light/Dark Mode
export function getPaperStyle(
  id = 'default',
  dark = false
) {
  const paper = getPaperColor(id);

  return {
    backgroundColor: dark
      ? paper.dark
      : paper.light,

    lineColor: dark
      ? paper.lineDark
      : paper.lineLight,

    accentColor: paper.accent,
  };
}