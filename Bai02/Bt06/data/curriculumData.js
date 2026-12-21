// Mã môn, tên môn, năm học, học kỳ,
// tín chỉ, lý thuyết, thực hành.

const rows = [
  [null, 'Kỹ năng khởi nghiệp và cuộc sống số', null, null, 0, 0, 0],
  ['KNS', 'Kỹ năng sống và môi trường', 0, 2, 0, 0, 0],
  ['MH01_GDCT', 'Giáo dục Chính trị', 1, 1, 4, 41, 29],
  ['MH03_GDTC', 'Giáo dục thể chất', 1, 1, 2, 5, 51],
  ['MH07_MMT', 'Mạng máy tính', 1, 1, 3, 26, 17],
  ['MH0540', 'Ngôn ngữ lập trình', 1, 1, 4, 30, 41],
  ['MH06-CĐ', 'Tiếng Anh', 1, 1, 6, 42, 72],
  ['MH05_TH', 'Tin học', 1, 1, 3, 15, 58],
  ['MĐ10_CTGT', 'Cấu trúc dữ liệu và giải thuật', 1, 2, 3, 30, 26],
  ['MH0109', 'Cơ sở dữ liệu', 1, 2, 3, 30, 28],
  ['MH0417', 'Lắp ráp và bảo trì máy tính', 1, 2, 2, 17, 39],
  ['Python', 'Lập trình Python cơ bản', 1, 2, 4, 34, 42],
  ['MH02_PL', 'Pháp luật', 1, 2, 2, 18, 10],
  ['MH0774', 'Thiết kế và quản trị website', 1, 2, 4, 32, 54],
  ['MH0852', 'Tiếng Anh chuyên ngành', 1, 2, 3, 30, 13],
  ['MĐM02', 'Cài đặt và sửa chữa các thiết bị văn phòng', 2, 1, 3, 22, 33],
  ['DHUD', 'Đồ họa ứng dụng 1 (Photoshop)', 2, 1, 4, 25, 46],
  ['MH04_GDQP', 'Giáo dục quốc phòng và an ninh', 2, 1, 4, 36, 35],
  ['MĐ11_HDHWS', 'Hệ điều hành Windows Server', 2, 1, 3, 24, 32],
  ['ĐK1', 'Kỹ năng bảo vệ môi trường, sử dụng năng lượng và tài nguyên hiệu quả', 2, 1, 1, 12, 7],
  ['ĐK2', 'Kỹ năng sống', 2, 1, 1, 12, 7],
  ['CNTT12', 'Lập trình Windows 1 (C#)', 2, 1, 4, 27, 44],
  ['MĐ25_1455', 'Phát triển ứng dụng web hướng máy khách (React và Redux)', 2, 1, 4, 32, 54],
  ['MH0622', 'Quản trị cơ sở dữ liệu với SQL Server', 2, 1, 4, 30, 41],
  ['TTCB-CD', 'Thực tập cơ bản', 2, 1, 5, 20, 180],
  ['MĐ21_1433', 'Đồ họa ứng dụng 2 (Illustrator)', 2, 2, 4, 24, 47],
  ['ĐK3', 'Kỹ năng khởi nghiệp', 2, 2, 1, 12, 7],
  ['ĐK4', 'Kỹ năng số', 2, 2, 1, 12, 7],
  ['MH514', 'Lập trình Web (ASP.NET CORE)', 2, 2, 4, 32, 54],
  ['MĐ23_1465', 'Lập trình Web với Python', 2, 2, 4, 32, 54],
  ['MH0426', 'Lập trình Windows 2 (ADO.Net)', 2, 2, 4, 32, 54],
  ['TTNC-CD', 'Thực tập nâng cao', 2, 2, 5, 20, 180],
  ['TN-CT', 'Chính trị - TN', 3, 1, 0, 0, 0],
  ['MĐ18_LTTBDD', 'Lập trình trên các thiết bị di động', 3, 1, 4, 32, 54],
  ['LTN', 'Lý thuyết chuyên môn', 3, 1, 1, 0, 0],
  ['MĐ26_1452', 'Phát triển ứng dụng web hướng máy chủ (NodeJS, Express và MongoDB)', 3, 1, 4, 32, 54],
  ['THN', 'Thực hành Nghề', 3, 1, 2, 0, 0],
  ['TTTN-CD', 'Thực tập tốt nghiệp', null, null, null, null, null],
];

export const CURRICULUM = rows.map(
  ([code, subject, year, semester, credits, theory, practice], i) => ({
    id: String(i + 1),
    code,
    subject,
    year,
    semester,
    credits,
    theory,
    practice,
    group: year > 0 ? `${year}-${semester}` : 'extra',
  })
);

export const SEMESTERS = [
  { id: 'all', label: 'Tất cả' },
  { id: '1-1', label: 'Năm 1 · HK1' },
  { id: '1-2', label: 'Năm 1 · HK2' },
  { id: '2-1', label: 'Năm 2 · HK1' },
  { id: '2-2', label: 'Năm 2 · HK2' },
  { id: '3-1', label: 'Năm 3 · HK1' },
  { id: 'extra', label: 'Bổ sung / TN' },
];

export function normalizeText(value = '') {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

export function filterSubjects(group = 'all', query = '') {
  const needle = normalizeText(query.trim());

  return CURRICULUM.filter(
    item =>
      (group === 'all' || item.group === group) &&
      normalizeText(
        `${item.subject} ${item.code || ''}`
      ).includes(needle)
  );
}