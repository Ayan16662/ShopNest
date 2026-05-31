import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../redux/productSlice';
import { fetchCategories } from '../services/api';

export default function FilterSidebar() {
  const dispatch = useDispatch();
  const filters = useSelector((s) => s.products.filters);
  const [categories, setCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([filters.minPrice, filters.maxPrice]);

  useEffect(() => {
    fetchCategories().then(({ data }) => setCategories(data)).catch(() => {});
  }, []);

  const handleCat = (cat) => dispatch(setFilter({ category: cat }));

  const handlePrice = () => {
    dispatch(setFilter({ minPrice: priceRange[0], maxPrice: priceRange[1] }));
  };

  return (
    <aside className="w-64 shrink-0 space-y-6">
      {/* Categories */}
      <div className="card p-5">
        <h3 className="font-display font-semibold text-gray-200 mb-4">Categories</h3>
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => handleCat('all')}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                filters.category === 'all' ? 'bg-brand-500/20 text-brand-400' : 'text-gray-400 hover:text-gray-200 hover:bg-dark-700'
              }`}
            >
              All Products
            </button>
          </li>
          {categories.map((cat) => (
            <li key={cat.slug || cat}>
              <button
                onClick={() => handleCat(cat.slug || cat)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm capitalize transition-colors ${
                  filters.category === (cat.slug || cat) ? 'bg-brand-500/20 text-brand-400' : 'text-gray-400 hover:text-gray-200 hover:bg-dark-700'
                }`}
              >
                {cat.name || cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price Range */}
      <div className="card p-5">
        <h3 className="font-display font-semibold text-gray-200 mb-4">Price Range</h3>
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="number"
              value={priceRange[0]}
              onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
              className="input-field text-sm"
              placeholder="Min"
            />
            <input
              type="number"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
              className="input-field text-sm"
              placeholder="Max"
            />
          </div>
          <button onClick={handlePrice} className="btn-primary w-full text-sm py-2">
            Apply
          </button>
        </div>
      </div>
    </aside>
  );
}
