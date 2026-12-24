
export const lightTheme = {
  background: '#F5F0E8',
  surface: '#FFFDF8',
  secondary: '#E8E3DA',
  text: '#171717',
  muted: '#666666',
  border: '#171717',
  accent: '#FF531F',
  lime: '#D9F54A',
  black: '#171717',
  white: '#FFFFFF',
};

export const darkTheme = {
  background: '#111111',
  surface: '#1D1D1D',
  secondary: '#292929',
  text: '#F5F0E8',
  muted: '#AAAAAA',
  border: '#454545',
  accent: '#FF531F',
  lime: '#D9F54A',
  black: '#171717',
  white: '#FFFFFF',
};

export const getTheme = (dark) =>
  dark ? darkTheme : lightTheme;
