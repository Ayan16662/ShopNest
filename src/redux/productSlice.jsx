import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchProducts, searchProducts, fetchProductsByCategory, fetchProductById } from '../services/api';

export const getProducts = createAsyncThunk('products/getAll', async ({ limit, skip, category, search }, { rejectWithValue }) => {
  try {
    let res;
    if (search) res = await searchProducts(search, limit, skip);
    else if (category && category !== 'all') res = await fetchProductsByCategory(category, limit, skip);
    else res = await fetchProducts(limit, skip);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const getProductById = createAsyncThunk('products/getById', async (id, { rejectWithValue }) => {
  try {
    const { data } = await fetchProductById(id);
    return data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    total: 0,
    selectedProduct: null,
    loading: false,
    detailLoading: false,
    error: null,
    filters: { category: 'all', sort: 'default', search: '', minPrice: 0, maxPrice: 10000 },
    pagination: { page: 1, limit: 12 },
  },
  reducers: {
    setFilter(state, { payload }) { state.filters = { ...state.filters, ...payload }; state.pagination.page = 1; },
    setPage(state, { payload }) { state.pagination.page = payload; },
    clearSelectedProduct(state) { state.selectedProduct = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(getProducts.fulfilled, (s, { payload }) => { s.loading = false; s.items = payload.products; s.total = payload.total; })
      .addCase(getProducts.rejected, (s, { payload }) => { s.loading = false; s.error = payload; })
      .addCase(getProductById.pending, (s) => { s.detailLoading = true; s.error = null; })
      .addCase(getProductById.fulfilled, (s, { payload }) => { s.detailLoading = false; s.selectedProduct = payload; })
      .addCase(getProductById.rejected, (s, { payload }) => { s.detailLoading = false; s.error = payload; });
  },
});

export const { setFilter, setPage, clearSelectedProduct } = productSlice.actions;

// Selectors
export const selectSortedProducts = (state) => {
  const { items, filters } = state.products;
  let sorted = [...items].filter(p => p.price >= filters.minPrice && p.price <= filters.maxPrice);
  if (filters.sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
  else if (filters.sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
  else if (filters.sort === 'rating') sorted.sort((a, b) => b.rating - a.rating);
  else if (filters.sort === 'discount') sorted.sort((a, b) => b.discountPercentage - a.discountPercentage);
  return sorted;
};

export default productSlice.reducer;
