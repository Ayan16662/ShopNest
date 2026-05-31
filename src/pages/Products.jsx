import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts, selectSortedProducts } from '../redux/productSlice';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import FilterSidebar from '../components/FilterSidebar';
import SortDropdown from '../components/SortDropdown';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import ErrorMessage from '../components/ErrorMessage';

export default function Products() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { loading, error, filters, pagination, total } = useSelector((s) => s.products);
  const products = useSelector(selectSortedProducts);

  // Sync URL params on mount
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get('search') || '';
    const category = params.get('category') || 'all';
    const skip = (pagination.page - 1) * pagination.limit;
    dispatch(getProducts({ limit: pagination.limit, skip, category: filters.category, search: filters.search }));
  }, [filters.category, filters.search, filters.sort, pagination.page]);

  const retry = () => dispatch(getProducts({ limit: pagination.limit, skip: 0 }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-white mb-2">All Products</h1>
        <p className="text-gray-500 text-sm font-mono">{total} products found</p>
      </div>

      <div className="flex gap-8">
        {/* Sidebar */}
        <div className="hidden md:block">
          <FilterSidebar />
        </div>

        {/* Main */}
        <div className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="flex gap-3 mb-6 flex-wrap">
            <div className="flex-1 min-w-[200px]">
              <SearchBar placeholder="Search in products..." />
            </div>
            <SortDropdown />
          </div>

          {error && <ErrorMessage message={error} onRetry={retry} />}

          {!error && (
            <>
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {loading
                  ? Array(12).fill(0).map((_, i) => <SkeletonCard key={i} />)
                  : products.length === 0
                    ? <div className="col-span-full text-center py-20 text-gray-500">No products found</div>
                    : products.map((p) => <ProductCard key={p.id} product={p} />)
                }
              </div>
              <Pagination />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
