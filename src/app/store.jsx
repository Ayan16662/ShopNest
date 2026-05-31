import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../redux/authSlice';
import productReducer from '../redux/productSlice';
import cartReducer from '../redux/cartSlice';
import wishlistReducer from '../redux/wishlistSlice';
import themeReducer from '../redux/themeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    theme: themeReducer,
  },
});
