import { createSlice } from '@reduxjs/toolkit';

export const initialState = { items: [], favorites: [], promoCode: '', orders: [] };
export const PROMO_CODE = 'KHOI10';
export const PROMO_RATE = 0.1;
export const calcTotals = (cart) => {
  const quantity = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const markdown = cart.items.reduce((sum, item) => sum + Math.max(0, item.oldPrice - item.price) * item.quantity, 0);
  const discount = cart.promoCode === PROMO_CODE ? Math.round(subtotal * PROMO_RATE) : 0;
  return { quantity, subtotal, discount, shipping: 0, total: subtotal - discount, savings: markdown + discount };
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const { product, size } = action.payload;
      if (!product || !product.sizes.includes(size)) return;
      const cartId = product.id + '-' + size;
      const existing = state.items.find(item => item.cartId === cartId);
      if (existing) existing.quantity += 1;
      else state.items.push({ ...product, cartId, size, quantity: 1 });
    },
    increaseQuantity(state, action) {
      const item = state.items.find(i => i.cartId === action.payload);
      if (item) item.quantity += 1;
    },
    decreaseQuantity(state, action) {
      const item = state.items.find(i => i.cartId === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(i => i.cartId !== action.payload);
      if (!state.items.length) state.promoCode = '';
    },
    clearCart(state) {
      state.items = [];
      state.promoCode = '';
    },
    toggleFavorite(state, action) {
      const id = action.payload;
      if (state.favorites.includes(id)) state.favorites = state.favorites.filter(i => i !== id);
      else state.favorites.push(id);
    },
    applyPromo(state, action) {
      if (state.items.length && String(action.payload).trim().toUpperCase() === PROMO_CODE) {
        state.promoCode = PROMO_CODE;
      }
    },
    removePromo(state) { state.promoCode = ''; },
    // Tạo lịch sử và làm trống giỏ trong CÙNG một lần cập nhật Redux.
    placeOrder(state, action) {
      if (!state.items.length) return;
      const { id, date, payment } = action.payload;
      const totals = calcTotals(state);
      state.orders.unshift({
        id, date, payment, ...totals,
        items: state.items.map(({ id: productId, name, size, quantity, price, image }) =>
          ({ productId, name, size, quantity, price, image })),
      });
      state.items = [];
      state.promoCode = '';
    },
  },
});
export const {
  addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart,
  toggleFavorite, applyPromo, removePromo, placeOrder,
} = cartSlice.actions;
export const selectCartItems = state => state.cart.items;
export const selectFavorites = state => state.cart.favorites;
export const selectOrders = state => state.cart.orders;
export const selectPromoCode = state => state.cart.promoCode;
export const selectTotalQuantity = state => calcTotals(state.cart).quantity;
export const selectTotalPrice = state => calcTotals(state.cart).subtotal;
export const selectDiscount = state => calcTotals(state.cart).discount;
export const selectFinalPrice = state => calcTotals(state.cart).total;
export const selectSavings = state => calcTotals(state.cart).savings;
export default cartSlice.reducer;