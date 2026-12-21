import { Platform } from 'react-native';

export const COLORS = {
  primary: '#132D23',
  primaryDark: '#0A2018',
  background: '#F7F3E9',
  card: '#FFFCF6',
  gold: '#AD8B51',
  goldDark: '#816232',
  goldLight: '#E5D2AC',
  text: '#25362C',
  brown: '#382D26',
  muted: '#777467',
  border: '#DDD3BE',
  white: '#FFFFFF',
  error: '#A13D36',
  success: '#346B4E',
};

export const FONTS = {
  serif: Platform.select({
    ios: 'Times New Roman',
    android: 'serif',
    web: '"Times New Roman", serif',
    default: 'serif',
  }),
};

export const SHADOW = Platform.select({
  web: {
    boxShadow: '0 8px 30px rgba(19, 45, 35, 0.07)',
  },

  default: {
    shadowColor: '#132D23',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
});