import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import { loadCartState, saveCartState } from '../utils/storage';

const savedCart = loadCartState();
export const store = configureStore({
  reducer: { cart: cartReducer },
  ...(savedCart ? { preloadedState: { cart: savedCart } } : {}),
});
store.subscribe(() => saveCartState(store.getState().cart));
export default store;