import { useDispatch, useSelector } from 'react-redux';
import { removeFromWishlist } from '../redux/wishlistSlice';
import { addToCart } from '../redux/cartSlice';
import { Link } from 'react-router-dom';

export default function Wishlist() {
  const dispatch = useDispatch();
  const { items } = useSelector((s) => s.wishlist);

  if (!items.length) return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <p className="text-6xl mb-6">♡</p>
      <h2 className="font-display text-2xl text-white mb-3">Your wishlist is empty</h2>
      <p className="text-gray-500 mb-8">Save items you love to come back to them later.</p>
      <Link to="/products" className="btn-primary px-8 py-3">Browse Products</Link>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-bold text-white">Wishlist</h1>
        <span className="badge bg-dark-700 text-gray-400 border border-dark-600 text-sm">{items.length} items</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((item) => {
          const discounted = (item.price * (1 - item.discountPercentage / 100)).toFixed(2);
          return (
            <div key={item.id} className="card group hover:border-brand-500/40 transition-all animate-fade-in">
              <Link to={`/products/${item.id}`} className="block aspect-square overflow-hidden bg-dark-700">
                <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </Link>
              <div className="p-4 space-y-2">
                <h3 className="text-sm font-medium text-gray-200 line-clamp-2">{item.title}</h3>
                <p className="text-brand-400 font-semibold">${discounted}</p>
                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => dispatch(addToCart({ ...item, quantity: 1 }))}
                    className="btn-primary text-xs py-1.5 flex-1"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => dispatch(removeFromWishlist(item.id))}
                    className="p-1.5 text-gray-500 hover:text-red-400 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
