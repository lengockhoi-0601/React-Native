import { CURRICULUM } from './curriculumData';

export const WEEKDAYS = [
  { id: 1, short: 'T2', name: 'Thứ Hai' },
  { id: 2, short: 'T3', name: 'Thứ Ba' },
  { id: 3, short: 'T4', name: 'Thứ Tư' },
  { id: 4, short: 'T5', name: 'Thứ Năm' },
  { id: 5, short: 'T6', name: 'Thứ Sáu' },
  { id: 6, short: 'T7', name: 'Thứ Bảy' },
  { id: 0, short: 'CN', name: 'Chủ nhật' },
];

// Giờ học, phòng và giảng viên là dữ liệu minh họa.
const meta = {
  MĐ18_LTTBDD: [
    'React Native · Expo',
    'Nguyễn Văn An',
    '#7047B5',
    '#F1EBFC',
    'phone-portrait-outline',
  ],
  MĐM02: [
    'Thiết bị văn phòng',
    'Trần Minh Đức',
    '#A65A14',
    '#FFF3E0',
    'print-outline',
  ],
  MĐ11_HDHWS: [
    'Windows Server',
    'Phạm Quốc Huy',
    '#2563EB',
    '#EAF0FF',
    'server-outline',
  ],
  CNTT12: [
    'C# · .NET',
    'Lê Hoàng Nam',
    '#9B39A5',
    '#F9E8F8',
    'desktop-outline',
  ],
  MĐ26_1452: [
    'NodeJS · Express · MongoDB',
    'Phạm Văn Minh',
    '#16836B',
    '#E6F5EF',
    'code-slash-outline',
  ],
  MĐ25_1455: [
    'React · Redux',
    'Nguyễn Minh Anh',
    '#087E94',
    '#E0F7FA',
    'logo-react',
  ],
  MH0622: [
    'Microsoft SQL Server',
    'Trần Thanh Bình',
    '#BE3455',
    '#FCE7F3',
    'layers-outline',
  ],
  DHUD: [
    'Adobe Photoshop',
    'Võ Thị Thanh',
    '#2457B5',
    '#E0EDFF',
    'color-palette-outline',
  ],
};

const lessons = [
  ['MĐ18_LTTBDD', 1, 'A.203', '07:00', '09:30', 'Thực hành'],
  ['MĐ26_1452', 1, 'A.201', '13:00', '15:30', 'Thực hành'],
  ['MĐ11_HDHWS', 2, 'B.204', '07:00', '09:30', 'Thực hành'],
  ['MĐM02', 2, 'B.105', '09:45', '11:30', 'Lý thuyết'],
  ['CNTT12', 3, 'A.205', '07:00', '09:30', 'Thực hành'],
  ['MĐ25_1455', 3, 'A.201', '13:00', '15:30', 'Thực hành'],
  ['MH0622', 4, 'B.102', '07:00', '09:30', 'Thực hành'],
  ['DHUD', 4, 'C.301', '13:00', '15:30', 'Thực hành'],
  ['MĐ26_1452', 5, 'A.201', '07:00', '09:30', 'Thực hành dự án'],
  ['MĐ18_LTTBDD', 5, 'A.203', '13:00', '15:30', 'Thực hành dự án'],
];

export const SCHEDULES = lessons.map(
  ([code, day, room, startTime, endTime, type], i) => {
    const course = CURRICULUM.find(item => item.code === code);

    const [technology, teacher, color, lightColor, icon] =
      meta[code];

    return {
      ...course,
      id: String(i + 1),
      day,
      room,
      startTime,
      endTime,
      type,
      technology,
      teacher,
      color,
      lightColor,
      icon,
    };
  }
);

export const SUBJECTS = Object.fromEntries(
  SCHEDULES.map(item => [item.code, item])
);

export function timeToMinutes(time) {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

export const getDuration = item =>
  timeToMinutes(item.endTime) -
  timeToMinutes(item.startTime);

export function formatDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;

  return h
    ? m
      ? `${h} giờ ${m} phút`
      : `${h} giờ`
    : `${m} phút`;
}

export function compactDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;

  return h
    ? `${h}h${m ? String(m).padStart(2, '0') : ''}`
    : `${m}p`;
}

export function getSchedulesByDay(day) {
  return SCHEDULES
    .filter(item => item.day === day)
    .sort((a, b) =>
      a.startTime.localeCompare(b.startTime)
    );
}

export const getDailyMinutes = day =>
  getSchedulesByDay(day).reduce(
    (sum, item) => sum + getDuration(item),
    0
  );

export const getWeeklyChart = () =>
  WEEKDAYS.map(day => ({
    ...day,
    minutes: getDailyMinutes(day.id),
    lessons: getSchedulesByDay(day.id).length,
  }));

export function getStatistics() {
  return {
    subjects: new Set(
      SCHEDULES.map(item => item.code)
    ).size,

    lessons: SCHEDULES.length,

    freeDays:
      7 - new Set(SCHEDULES.map(item => item.day)).size,

    totalMinutes: SCHEDULES.reduce(
      (sum, item) => sum + getDuration(item),
      0
    ),
  };
}