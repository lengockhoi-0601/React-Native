
export const classes = [
  { id: 1, name: 'CDCNTT18A' },
  { id: 2, name: 'CDCNTT18B' },
  { id: 3, name: 'CDCNTT18C' },
];

const names = [
  'Võ Đức Anh',
  'A Chiến',
  'Nguyễn Thành Danh',
  'Nguyễn Đức Dưỡng',
  'Cao Bảo Đại',
  'Võ Tiến Đạt',
  'Hồ Sỹ Ngọc Hải',
  'Phạm Ngọc Hiếu',
  'Bo Mang Quốc Hoàng',
  'Nguyễn Anh Kiệt',
  'Lê Ngọc Khôi',
  'Nguyễn Thành Long',
  'A Nguyên',
  'Nguyễn Trần Nhật Tiến',
  'Lê Trần Thạnh',
  'Cao Văn Thượng',
  'Trần Huỳnh Vũ',
  'Sinh viên mẫu A01',
  'Sinh viên mẫu A02',
  'Sinh viên mẫu C01',
];

// Điểm số minh họa, không phải điểm thực tế.
const scores = [
  8.1, 7.5, 8.6, 6.8, 9.0,
  7.2, 8.4, 8.9, 7.8, 9.1,
  8.5, 7.6, 6.7, 8.8, 7.9,
  8.0, 9.2, 8.1, 7.5, 8.4,
];

export const students = names.map((fullname, index) => ({
  class_id: index < 17 ? 2 : index < 19 ? 1 : 3,

  code: fullname === 'Lê Ngọc Khôi'
    ? 'CDCNTT18B16'
    : `DEMO${String(index + 1).padStart(3, '0')}`,

  fullname,
  email: '',
  phone: '',
  score: scores[index],
}));
