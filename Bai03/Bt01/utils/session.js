export function summarize(history) {
  return {
    total: history.length,
    confirmed: history.filter(item => item.outcome === 'confirmed').length,
    cancelled: history.filter(item => item.outcome === 'cancelled').length,
  };
}
export function makeResult(title, message, color, icon, outcome) {
  return {
    title, message, color, icon, outcome,
    time: new Date().toLocaleTimeString('vi-VN', {
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    }),
  };
}