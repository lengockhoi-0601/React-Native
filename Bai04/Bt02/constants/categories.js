
export const CATEGORIES = [
  {
    id: 'study',
    name: 'Học tập',
    icon: 'school-outline',
    color: '#456A96',
    background: '#D5E4F4',
  },
  {
    id: 'work',
    name: 'Công việc',
    icon: 'briefcase-outline',
    color: '#79619C',
    background: '#E5DDF2',
  },
  {
    id: 'personal',
    name: 'Cá nhân',
    icon: 'person-outline',
    color: '#A7656F',
    background: '#F2D9DC',
  },
  {
    id: 'idea',
    name: 'Ý tưởng',
    icon: 'bulb-outline',
    color: '#92752D',
    background: '#F4E8B9',
  },
  {
    id: 'finance',
    name: 'Tài chính',
    icon: 'wallet-outline',
    color: '#547B5D',
    background: '#DCEAD8',
  },
  {
    id: 'plan',
    name: 'Kế hoạch',
    icon: 'calendar-outline',
    color: '#A66B3F',
    background: '#F4DFCA',
  },
  {
    id: 'health',
    name: 'Sức khỏe',
    icon: 'heart-outline',
    color: '#A95858',
    background: '#F1D6D3',
  },
  {
    id: 'other',
    name: 'Khác',
    icon: 'folder-outline',
    color: '#6D7480',
    background: '#E2E5EA',
  },
];

export const getCategory = (id) =>
  CATEGORIES.find((item) => item.id === id) ||
  CATEGORIES[CATEGORIES.length - 1];
