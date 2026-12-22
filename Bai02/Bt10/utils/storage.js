import { Platform } from 'react-native';
import { products } from '../data/products';
import { initialState, PROMO_CODE } from '../redux/cartSlice';

const KEY = 'khoi-studio-shoppingapp-premium-v2';
function storage() {
  // Snack Web: sandbox hoặc chế độ riêng tư có thể chặn localStorage.
  if (Platform.OS !== 'web' || typeof window === 'undefined') return null;
  return window.localStorage;
}

export function loadCartState() {
  try {
    const raw = storage()?.getItem(KEY);
    if (!raw) return undefined;
    const data = JSON.parse(raw);
    if (!data || data.version !== 2) return undefined;
    // Khôi phục giá và thông tin dựa trên danh mục hiện tại.
    const byVariant = {};
    for (const row of Array.isArray(data.items) ? data.items : []) {
      if (!row || typeof row !== 'object') continue;
      const product = products.find(p => p.id === row.id);
      if (!product || !product.sizes.includes(row.size) || !Number.isSafeInteger(row.quantity) || row.quantity < 1) continue;
      const cartId = product.id + '-' + row.size;
      if (!byVariant[cartId]) byVariant[cartId] = { ...product, cartId, size: row.size, quantity: 0 };
      byVariant[cartId].quantity += Math.min(row.quantity, 9999);
    }
    const items = Object.values(byVariant);
    const favorites = [...new Set((Array.isArray(data.favorites) ? data.favorites : []).filter(id => products.some(p => p.id === id)))];
    const orders = (Array.isArray(data.orders) ? data.orders : []).filter(o =>
      o && typeof o.id === 'string' && typeof o.date === 'string' &&
      Number.isFinite(o.total) && Number.isFinite(o.quantity) && Array.isArray(o.items));
    return { ...initialState, items, favorites, orders,
      promoCode: items.length && data.promoCode === PROMO_CODE ? PROMO_CODE : '' };
  } catch {
    return undefined;
  }
}

export function saveCartState(cart) {
  try {
    const target = storage();
    if (!target) return;
    target.setItem(KEY, JSON.stringify({
      version: 2,
      items: cart.items.map(({ id, size, quantity }) => ({ id, size, quantity })),
      favorites: cart.favorites, promoCode: cart.promoCode, orders: cart.orders,
    }));
  } catch {
    // Không làm ứng dụng ngừng hoạt động nếu trình duyệt chặn lưu trữ.
  }
}