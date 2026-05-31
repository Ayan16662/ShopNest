import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loginUser } from '../services/api';
import { toast } from 'react-toastify';

const savedUser = JSON.parse(localStorage.getItem('user'));

export const loginAsync = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await loginUser(credentials);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Login failed');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: savedUser || null,
    token: localStorage.getItem('token') || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      toast.info('Logged out successfully');
    },
    clearError(state) { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAsync.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(loginAsync.fulfilled, (s, { payload }) => {
        s.loading = false;
        s.user = payload;
        s.token = payload.token;
        localStorage.setItem('token', payload.token);
        localStorage.setItem('user', JSON.stringify(payload));
        toast.success(`Welcome back, ${payload.firstName}!`);
      })
      .addCase(loginAsync.rejected, (s, { payload }) => {
        s.loading = false;
        s.error = payload;
        toast.error(payload);
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
