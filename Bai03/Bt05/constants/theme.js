
export const COLORS = {
  background: '#060D19',
  surface: '#0A1828',
  card: '#0D1C2C',
  border: '#25425C',

  primary: '#38BDF8',
  green: '#4ADE80',
  red: '#F87171',
  amber: '#FBBF24',

  white: '#F1F5F9',
  muted: '#A0B6CC',
  dim: '#7893AC',
};

export const NETWORK_TYPES = {
  wifi: 'Wi-Fi',
  cellular: 'Mạng di động',
  ethernet: 'Ethernet',
  bluetooth: 'Bluetooth',
  vpn: 'VPN',
  wimax: 'WiMAX',
  other: 'Mạng khác',
  none: 'Không có kết nối mạng',
  unknown: 'Chưa xác định',
};

export function formatTime(value) {
  if (!value) return '--:--:--';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '--:--:--';
  }

  const pad = n => String(n).padStart(2, '0');

  return [
    pad(date.getHours()),
    pad(date.getMinutes()),
    pad(date.getSeconds()),
  ].join(':');
}

export function formatDate(value) {
  if (!value) return 'Chưa ghi nhận';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Chưa xác định';
  }

  const pad = n => String(n).padStart(2, '0');

  return `${pad(date.getDate())}/${pad(
    date.getMonth() + 1
  )}/${date.getFullYear()}`;
}
