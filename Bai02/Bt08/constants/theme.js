
export const COLORS = {
  forest: '#183D32',
  forestDark: '#102B23',
  orange: '#E87936',
  orangeLight: '#FF9959',
  sand: '#F4F2E9',
  sage: '#A8B9A3',
  ink: '#14221C',
  gold: '#D9B46F',
  white: '#FFFFFF',
  success: '#39845C',
  danger: '#E05252',
};

export const lightTheme = {
  dark: false,

  background: '#F4F2E9',
  surface: '#FFFFFF',
  surfaceAlt: '#EDF0E8',

  primary: '#183D32',
  accent: '#E87936',
  secondary: '#A8B9A3',

  text: '#14221C',
  muted: '#68796E',
  border: '#E0E5DB',
  category: '#E4EBE0',

  success: '#39845C',
  warning: '#D9A441',
  danger: '#E05252',
  info: '#487EAD',
  gold: '#D9B46F',

  white: '#FFFFFF',
  overlay: 'rgba(0,0,0,0.45)',
  shadow: '#183D32',
  skeleton: '#E0E5DB',

  gradient: ['#183D32', '#102B23'],
  heroGradient: [
    'transparent',
    'rgba(10,30,20,0.45)',
    'rgba(10,30,20,0.95)',
  ],
};

export const darkTheme = {
  dark: true,

  background: '#101C16',
  surface: '#1C3026',
  surfaceAlt: '#233B2E',

  primary: '#A8CDB4',
  accent: '#FF9959',
  secondary: '#819B89',

  text: '#F4F2E9',
  muted: '#A1B4A6',
  border: '#30473A',
  category: '#294337',

  success: '#72C493',
  warning: '#F1C46B',
  danger: '#FF7070',
  info: '#8CBCE6',
  gold: '#EBCB8B',

  white: '#FFFFFF',
  overlay: 'rgba(0,0,0,0.65)',
  shadow: '#000000',
  skeleton: '#30473A',

  gradient: ['#183D32', '#0C1913'],
  heroGradient: [
    'transparent',
    'rgba(5,15,10,0.45)',
    'rgba(5,15,10,0.98)',
  ],
};

export const STUDENT = {
  name: 'Lê Ngọc Khôi',
  shortName: 'Khôi',
  studentId: 'CDCNTT18B16',
  avatar: 'LK',

  role: 'Sinh viên Công nghệ thông tin',
  explorerTitle: 'Adventure Explorer',

  brand: 'KHOI. ADVENTURE',
  appName: 'TravellingApp',
  version: '2.0.0',
  edition: 'Ultimate Premium',

  slogan: 'Đi xa hơn – Khám phá nhiều hơn.',
  englishSlogan: 'Go further. Discover more.',

  bio: 'Yêu công nghệ, thiên nhiên và những hành trình khám phá Việt Nam.',

  github: 'https://github.com/lengockhoi-0601',

  copyright: '© 2026 Lê Ngọc Khôi',
};

export const BREAKPOINTS = {
  mobile: 480,
  tablet: 768,
  desktop: 1024,
  wide: 1440,
};

export const RADIUS = {
  small: 8,
  medium: 14,
  large: 22,
  extraLarge: 30,
  full: 999,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  section: 40,
};

export const TYPOGRAPHY = {
  caption: 11,
  small: 12,
  body: 14,
  medium: 16,
  subtitle: 18,
  title: 24,
  heading: 32,
  display: 42,
};

export const SHADOWS = {
  small: {
    shadowColor: '#14221C',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 2,
  },

  medium: {
    shadowColor: '#14221C',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
  },

  large: {
    shadowColor: '#14221C',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.18,
    shadowRadius: 22,
    elevation: 8,
  },
};

export const APP_CONFIG = {
  drawerWidth: 260,
  heroInterval: 5000,
  toastDuration: 2500,
  maxRecentItems: 10,
  maxTripDays: 30,
  storageKey: '@khoi_adventure_settings',
};
