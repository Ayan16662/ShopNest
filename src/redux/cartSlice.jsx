import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const saved = JSON.parse(localStorage.getItem('cart')) || [];

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: saved },
  reducers: {
    addToCart(state, { payload }) {
      const existing = state.items.find(i => i.id === payload.id);
      if (existing) {
        existing.quantity += payload.quantity || 1;
        toast.success('Quantity updated!');
      } else {
        state.items.push({ ...payload, quantity: payload.quantity || 1 });
        toast.success('Added to cart!');
      }
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    removeFromCart(state, { payload }) {
      state.items = state.items.filter(i => i.id !== payload);
      localStorage.setItem('cart', JSON.stringify(state.items));
      toast.info('Removed from cart');
    },
    updateQty(state, { payload: { id, qty } }) {
      const item = state.items.find(i => i.id === id);
      if (item) { item.quantity = Math.max(1, qty); }
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    clearCart(state) {
      state.items = [];
      localStorage.removeItem('cart');
    },
  },
});

export const { addToCart, removeFromCart, updateQty, clearCart } = cartSlice.actions;

export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);

export default cartSlice.reducer;
