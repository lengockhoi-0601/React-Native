import React, { createContext, useContext } from 'react';

export const APP_INFO = {
  name: 'KhoiForest', projectName: 'FlashCardApp',
  slogan: 'Plant words. Grow knowledge.',
  sloganVN: 'Gieo từ vựng – Ươm mầm tri thức',
  author: 'Lê Ngọc Khôi', studentId: 'CDCNTT18B16', version: '2.0.0',
};
export const LIGHT = {
  dark: false, background: '#F4F3E9', surface: '#FFFFFF', surfaceAlt: '#E8EEDF',
  primary: '#214F3B', primaryDark: '#173A2C', onPrimary: '#FFFFFF',
  accent: '#B9D39A', accentText: '#315834', text: '#24392F', muted: '#586C5D',
  border: '#DDE6D5', success: '#246B43', successBg: '#E0F0DC',
  warning: '#8A541D', warningBg: '#FFF0D9', error: '#A64242', errorBg: '#FBE8E4',
  hero: '#214F3B', heroText: '#F7F9EF', heroMuted: '#D3E6BD',
};
export const DARK = {
  dark: true, background: '#101D17', surface: '#1C3026', surfaceAlt: '#283C30',
  primary: '#B9D39A', primaryDark: '#173A2C', onPrimary: '#173A2C',
  accent: '#B9D39A', accentText: '#D2E6BD', text: '#F0F6EA', muted: '#B1C6AE',
  border: '#365040', success: '#C4E3AA', successBg: '#294A36',
  warning: '#F5D5A3', warningBg: '#4C3827', error: '#F7B1A7', errorBg: '#492F2C',
  hero: '#274C38', heroText: '#F7F9EF', heroMuted: '#D3E6BD',
};
export const ThemeContext = createContext(LIGHT);
export const ThemeProvider = ({mode, children}) =>
  React.createElement(ThemeContext.Provider, {value: mode === 'dark' ? DARK : LIGHT}, children);
export const useTheme = () => useContext(ThemeContext);
export const PLANT_STAGES = [
  {name:'Hạt giống', progress:0}, {name:'Nảy mầm', progress:25},
  {name:'Lá non', progress:50}, {name:'Phát triển', progress:75},
  {name:'Trưởng thành', progress:100},
];
export const deckPalette = (deck, theme) => ({
  bg: theme.dark ? theme.surfaceAlt : deck.color,
  ink: theme.dark ? theme.accent : deck.accent,
});