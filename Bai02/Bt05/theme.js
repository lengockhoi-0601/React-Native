import { Platform } from 'react-native';

export const C = {
  bg: '#101B17',
  surface: '#182923',
  card: '#1C3028',
  border: '#344B3D',
  gold: '#E8CC88',
  goldDeep: '#98703C',
  ink: '#102019',
  text: '#F4EBD6',
  muted: '#AABBB0',
  green: '#84C4A0',
  red: '#DCA18F',
  light: '#F0E3C6',
};

export const serif = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  web: 'Georgia, serif',
});

export const shadow = {
  shadowColor: '#000000',
  shadowOpacity: 0.26,
  shadowRadius: 14,
  shadowOffset: {
    width: 0,
    height: 7,
  },
  elevation: 4,
};