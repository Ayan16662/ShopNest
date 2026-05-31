import axios from 'axios';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});

// Attach token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── Products ──────────────────────────────────────────────
export const fetchProducts = (limit = 20, skip = 0) =>
  api.get(`/products?limit=${limit}&skip=${skip}&select=id,title,price,thumbnail,rating,stock,category,discountPercentage`);

export const fetchProductById = (id) => api.get(`/products/${id}`);

export const searchProducts = (q, limit = 20, skip = 0) =>
  api.get(`/products/search?q=${q}&limit=${limit}&skip=${skip}`);

export const fetchProductsByCategory = (cat, limit = 20, skip = 0) =>
  api.get(`/products/category/${cat}?limit=${limit}&skip=${skip}`);

export const fetchCategories = () => api.get('/products/categories');

// ── Auth ──────────────────────────────────────────────────
export const loginUser = (credentials) => api.post('/auth/login', credentials);

export const getAuthUser = () => api.get('/auth/me');

export default api;
