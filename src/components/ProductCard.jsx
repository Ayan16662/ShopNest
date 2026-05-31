import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '../redux/wishlistSlice';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const isWishlisted = useSelector(selectIsWishlisted(product.id));
  const discounted = (product.price * (1 - product.discountPercentage / 100)).toFixed(2);

  const wishlistPayload = {
    id: product.id, title: product.title, price: product.price,
    thumbnail: product.thumbnail, discountPercentage: product.discountPercentage,
  };
  const cartPayload = { ...wishlistPayload, quantity: 1 };

  return (
    <div className="card group hover:border-brand-500/40 transition-all duration-300 animate-fade-in">
      {/* Image */}
      <Link to={`/products/${product.id}`} className="block overflow-hidden aspect-square bg-dark-700 relative">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {product.discountPercentage > 5 && (
          <span className="absolute top-2 left-2 badge bg-brand-500 text-white">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
        {product.stock < 10 && (
          <span className="absolute top-2 right-2 badge bg-red-900/80 text-red-300 border border-red-700">
            Low Stock
          </span>
        )}
      </Link>

      {/* Info */}
      <div className="p-4 space-y-2">
        <p className="text-xs text-gray-500 capitalize font-mono">{product.category}</p>
        <Link to={`/products/${product.id}`}>
          <h3 className="font-medium text-gray-200 text-sm leading-snug line-clamp-2 hover:text-brand-400 transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <span className="text-yellow-400 text-xs">{'★'.repeat(Math.round(product.rating))}</span>
          <span className="text-gray-500 text-xs font-mono">({product.rating})</span>
        </div>

        {/* Price row */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="text-brand-400 font-semibold">${discounted}</span>
            {product.discountPercentage > 1 && (
              <span className="text-gray-600 text-xs line-through ml-2">${product.price}</span>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => dispatch(toggleWishlist(wishlistPayload))}
              className={`p-1.5 rounded-lg transition-colors ${isWishlisted ? 'text-red-400 bg-red-900/20' : 'text-gray-500 hover:text-red-400 hover:bg-red-900/20'}`}
              title="Wishlist"
            >
              <svg className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
            <button
              onClick={() => dispatch(addToCart(cartPayload))}
              className="btn-primary text-xs py-1.5 px-3"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
