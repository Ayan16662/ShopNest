import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const saved = JSON.parse(localStorage.getItem('wishlist')) || [];

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: saved },
  reducers: {
    toggleWishlist(state, { payload }) {
      const idx = state.items.findIndex(i => i.id === payload.id);
      if (idx >= 0) {
        state.items.splice(idx, 1);
        toast.info('Removed from wishlist');
      } else {
        state.items.push(payload);
        toast.success('Added to wishlist!');
      }
      localStorage.setItem('wishlist', JSON.stringify(state.items));
    },
    removeFromWishlist(state, { payload }) {
      state.items = state.items.filter(i => i.id !== payload);
      localStorage.setItem('wishlist', JSON.stringify(state.items));
    },
  },
});

export const { toggleWishlist, removeFromWishlist } = wishlistSlice.actions;

export const selectIsWishlisted = (id) => (state) =>
  state.wishlist.items.some(i => i.id === id);

export default wishlistSlice.reducer;
