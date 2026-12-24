export const BRAND = {
  name: 'Khoi ProfileApp',
  edition: 'Studio Pro · Ultimate',
  author: 'Lê Ngọc Khôi',
  studentId: 'CDCNTT18B16',
  version: '2.0.0',
};

export const PALETTES = {
  violet: { label: 'Royal Violet', swatch: '#6254B1', light: '#51439F', dark: '#B8A9FF', card: ['#202347', '#484288', '#6C5B9E'], darkCard: ['#191C35', '#353063', '#62539C'] },
  ocean: { label: 'Ocean Blue', swatch: '#247A9F', light: '#14658A', dark: '#7BD4F5', card: ['#132C43', '#225D7D', '#2D6D88'], darkCard: ['#122332', '#214D64', '#356F87'] },
  emerald: { label: 'Emerald', swatch: '#207C64', light: '#14664E', dark: '#77E0B8', card: ['#123B39', '#23674F', '#397A5C'], darkCard: ['#102E2A', '#20513E', '#397D60'] },
  rose: { label: 'Rose Gold', swatch: '#B36382', light: '#9B3E64', dark: '#F5A7C3', card: ['#442B43', '#81475F', '#955A76'], darkCard: ['#302036', '#673950', '#A35A7C'] },
};

export const DEFAULT_PREFERENCES = { mode: 'light', palette: 'violet' };

export function getTheme(preferences = DEFAULT_PREFERENCES) {
  const p = PALETTES[preferences.palette] || PALETTES.violet;
  const dark = preferences.mode === 'dark';
  return {
    dark,
    primary: dark ? p.dark : p.light,
    button: p.light,
    onButton: '#FFFFFF',
    cardGradient: dark ? p.darkCard : p.card,
    pageGradient: dark ? ['#111321', '#1C1B2E'] : ['#F4F5FB', '#ECE7F6'],
    background: dark ? '#111321' : '#F4F5FB',
    surface: dark ? '#202237' : '#FFFFFF',
    input: dark ? '#2B2D43' : '#F6F6FA',
    text: dark ? '#F7F5FF' : '#20273C',
    muted: dark ? '#B9B8CB' : '#616A82',
    border: dark ? '#3C3F58' : '#E2E4F0',
    tint: dark ? '#30314C' : '#F0EDF9',
    success: dark ? '#8FE0BD' : '#176C50',
    danger: dark ? '#FFA5B8' : '#B83150',
    dangerBg: dark ? '#45283A' : '#FCEAF0',
    dangerButton: '#AA2945',
  };
}