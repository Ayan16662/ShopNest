import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts } from '../redux/productSlice';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import { Link } from 'react-router-dom';

const CATEGORIES = ['smartphones', 'laptops', 'fragrances', 'skincare', 'groceries', 'home-decoration'];

export default function Home() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((s) => s.products);

  useEffect(() => {
    dispatch(getProducts({ limit: 8, skip: 0 }));
  }, [dispatch]);

  return (
    <div>
      <Hero />

      {/* Categories strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="font-display text-2xl font-semibold text-white mb-6">Shop by Category</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to={`/products?category=${cat}`}
              className="card p-4 text-center hover:border-brand-500/50 transition-all group"
            >
              <p className="text-xs text-gray-400 capitalize group-hover:text-brand-400 transition-colors leading-tight">
                {cat.replace('-', ' ')}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-semibold text-white">Featured Products</h2>
          <Link to="/products" className="text-brand-400 text-sm hover:text-brand-300 transition-colors">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {loading
            ? Array(8).fill(0).map((_, i) => <SkeletonCard key={i} />)
            : items.map((p) => <ProductCard key={p.id} product={p} />)
          }
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-brand-900/40 to-dark-800 border-y border-dark-700 py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Free Shipping on Orders Over $50
          </h2>
          <p className="text-gray-400 mb-6">Join thousands of happy shoppers. Sign up for exclusive deals.</p>
          <Link to="/register" className="btn-primary px-10 py-3 text-base">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
