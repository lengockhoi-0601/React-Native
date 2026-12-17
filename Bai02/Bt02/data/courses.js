
import { COLORS } from '../constants/theme';

const data = [
  {
    id: '01',
    title: 'React Native',
    subtitle: 'Mobile App Development',
    description: 'Phát triển ứng dụng di động đa nền tảng.',
    icon: 'logo-react',
    color: COLORS.blue,
    completedLessons: 12,
    totalLessons: 16,
  },
  {
    id: '02',
    title: 'Node.js',
    subtitle: 'Backend Development',
    description: 'Xây dựng máy chủ và RESTful API.',
    icon: 'terminal-outline',
    color: COLORS.red,
    completedLessons: 9,
    totalLessons: 15,
  },
  {
    id: '03',
    title: 'MongoDB',
    subtitle: 'Database Management',
    description: 'Quản lý cơ sở dữ liệu NoSQL.',
    icon: 'server-outline',
    color: COLORS.yellow,
    completedLessons: 4,
    totalLessons: 10,
  },
  {
    id: '04',
    title: 'JavaScript',
    subtitle: 'Programming Fundamentals',
    description: 'Nền tảng lập trình ứng dụng.',
    icon: 'code-slash-outline',
    color: COLORS.black,
    completedLessons: 16,
    totalLessons: 20,
  },
  {
    id: '05',
    title: 'HTML & CSS',
    subtitle: 'Web Interface Design',
    description: 'Thiết kế giao diện website.',
    icon: 'globe-outline',
    color: COLORS.blue,
    completedLessons: 12,
    totalLessons: 12,
  },
  {
    id: '06',
    title: 'Git & GitHub',
    subtitle: 'Version Control',
    description: 'Quản lý phiên bản mã nguồn.',
    icon: 'git-branch-outline',
    color: COLORS.red,
    completedLessons: 8,
    totalLessons: 8,
  },
];

export const COURSES = data.map(course => ({
  ...course,
  progress: Math.round(
    course.completedLessons / course.totalLessons * 100
  ),
  status:
    course.completedLessons === course.totalLessons
      ? 'completed'
      : 'studying',
}));
