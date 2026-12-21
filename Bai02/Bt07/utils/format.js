export const formatMoney = (value) =>
  String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' đ';

export function dateKey(date) {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');

  return `${day}/${month}/${date.getFullYear()}`;
}

export function getDates(count = 14) {
  const today = new Date();

  const weekdays = [
    'CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'
  ];

  return Array.from({ length: count }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);

    return {
      key: dateKey(date),
      day: date.getDate(),
      weekday: weekdays[date.getDay()],
      month: date.getMonth() + 1,
      year: date.getFullYear(),
    };
  });
}

export const TIME_SLOTS = [
  '09:00', '09:30', '10:00',
  '10:30', '11:00', '11:30',
  '13:00', '13:30', '14:00',
  '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00',
  '17:30',
];

export function isTimeUnavailable(date, time, duration) {
  const [day, month, year] = date.split('/').map(Number);
  const [hour, minute] = time.split(':').map(Number);

  const appointment = new Date(
    year, month - 1, day, hour, minute
  );

  const closingTime = 19 * 60;
  const endTime = hour * 60 + minute + duration;

  return (
    appointment <= new Date() ||
    endTime > closingTime
  );
}