import { createSlice } from '@reduxjs/toolkit';

const saved = localStorage.getItem('theme');
// Default: dark
const initialTheme = saved || 'dark';

// Apply theme to <html> immediately on load
document.documentElement.setAttribute('data-theme', initialTheme);

const themeSlice = createSlice({
  name: 'theme',
  initialState: { mode: initialTheme },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', state.mode);
      document.documentElement.setAttribute('data-theme', state.mode);
    },
    setTheme(state, { payload }) {
      state.mode = payload;
      localStorage.setItem('theme', payload);
      document.documentElement.setAttribute('data-theme', payload);
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export const selectTheme = (state) => state.theme.mode;
export default themeSlice.reducer;
