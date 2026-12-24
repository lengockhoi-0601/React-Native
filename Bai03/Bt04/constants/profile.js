export const EMPTY_PROFILE = {
  studentId: '', fullName: '', className: '', email: '', hobbies: '', avatar: '',
};

export const FIELDS = [
  { key: 'studentId', label: 'Mã sinh viên', icon: 'card-outline', placeholder: 'VD: CDCNTT18B16', maxLength: 30, autoCapitalize: 'characters' },
  { key: 'fullName', label: 'Họ và tên', icon: 'person-outline', placeholder: 'VD: Lê Ngọc Khôi', maxLength: 80, autoCapitalize: 'words' },
  { key: 'className', label: 'Lớp', icon: 'school-outline', placeholder: 'Nhập tên lớp', maxLength: 50 },
  { key: 'email', label: 'Email', icon: 'mail-outline', placeholder: 'khoi@example.com', maxLength: 120, keyboardType: 'email-address', autoCapitalize: 'none' },
  { key: 'hobbies', label: 'Sở thích', icon: 'heart-outline', placeholder: 'Lập trình, Thiết kế, Âm nhạc…', maxLength: 250, multiline: true },
];

export const HOBBIES = [
  { name: 'Lập trình', icon: 'code-slash-outline' },
  { name: 'Thiết kế', icon: 'color-palette-outline' },
  { name: 'Âm nhạc', icon: 'musical-notes-outline' },
  { name: 'Đọc sách', icon: 'book-outline' },
  { name: 'Thể thao', icon: 'football-outline' },
  { name: 'Du lịch', icon: 'airplane-outline' },
];