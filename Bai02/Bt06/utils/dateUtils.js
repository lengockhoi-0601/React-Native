import {
  getSchedulesByDay,
  WEEKDAYS,
} from '../data/scheduleData';

export function formatDate(date) {
  return `${String(date.getDate()).padStart(2, '0')}/${String(
    date.getMonth() + 1
  ).padStart(2, '0')}/${date.getFullYear()}`;
}

export function getCurrentWeek(now = new Date(), offset = 0) {
  const monday = new Date(now);

  monday.setDate(
    monday.getDate() - (monday.getDay() + 6) % 7 + offset * 7
  );

  monday.setHours(0, 0, 0, 0);

  return Array.from({ length: 7 }, (_, i) => {
    const fullDate = new Date(monday);

    fullDate.setDate(monday.getDate() + i);

    return {
      id: fullDate.getDay(),
      date: fullDate.getDate(),
      fullDate,
      isToday:
        fullDate.toDateString() === now.toDateString(),
    };
  });
}

export const getWeekRange = week =>
  `${formatDate(week[0].fullDate)} – ${formatDate(
    week[6].fullDate
  )}`;

export function getGreeting(now = new Date()) {
  return now.getHours() < 12
    ? 'Chào buổi sáng'
    : now.getHours() < 18
      ? 'Chào buổi chiều'
      : 'Chào buổi tối';
}

export function getClassDate(date, time) {
  const d = new Date(date);
  const [h, m] = time.split(':').map(Number);

  d.setHours(h, m, 0, 0);

  return d;
}

export function getClassStatus(item, date, now = new Date()) {
  if (now >= getClassDate(date, item.endTime)) {
    return {
      label: 'Đã kết thúc',
      color: '#52637B',
      background: '#EDF2FA',
      icon: 'checkmark-done-outline',
    };
  }

  if (now >= getClassDate(date, item.startTime)) {
    return {
      label: 'Đang diễn ra',
      color: '#137158',
      background: '#E6F5EF',
      icon: 'radio-button-on-outline',
    };
  }

  return {
    label: 'Sắp diễn ra',
    color: '#805811',
    background: '#FBF3E2',
    icon: 'time-outline',
  };
}

export function getNextClass(now = new Date()) {
  for (let offset = 0; offset <= 7; offset++) {
    const fullDate = new Date(now);

    fullDate.setDate(now.getDate() + offset);

    for (const item of getSchedulesByDay(fullDate.getDay())) {
      const startDate = getClassDate(fullDate, item.startTime);

      if (startDate > now) {
        return {
          ...item,
          fullDate,
          startDate,
          dayName: WEEKDAYS.find(
            d => d.id === fullDate.getDay()
          ).name,
          minutesLeft: Math.ceil((startDate - now) / 60000),
        };
      }
    }
  }

  return null;
}

export function formatCountdown(minutes) {
  const d = Math.floor(minutes / 1440);
  const h = Math.floor(minutes % 1440 / 60);
  const m = minutes % 60;

  return d
    ? `Còn ${d} ngày ${h} giờ`
    : h
      ? `Còn ${h} giờ ${m} phút`
      : `Còn ${m} phút`;
}