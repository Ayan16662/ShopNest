import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProductById, clearSelectedProduct } from '../redux/productSlice';
import { addToCart } from '../redux/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '../redux/wishlistSlice';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedProduct: product, detailLoading, error } = useSelector((s) => s.products);
  const isWishlisted = useSelector(selectIsWishlisted(Number(id)));
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    dispatch(getProductById(id));
    return () => dispatch(clearSelectedProduct());
  }, [id]);

  if (detailLoading) return <Loader text="Loading product..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => dispatch(getProductById(id))} />;
  if (!product) return null;

  const discounted = (product.price * (1 - product.discountPercentage / 100)).toFixed(2);
  const images = product.images?.length ? product.images : [product.thumbnail];

  const handleAddToCart = () => {
    dispatch(addToCart({ id: product.id, title: product.title, price: product.price, thumbnail: product.thumbnail, quantity: qty, discountPercentage: product.discountPercentage }));
  };

  const wishlistPayload = { id: product.id, title: product.title, price: product.price, thumbnail: product.thumbnail, discountPercentage: product.discountPercentage };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <button onClick={() => navigate(-1)} className="text-gray-500 hover:text-brand-400 text-sm mb-6 transition-colors flex items-center gap-1">
        ← Back
      </button>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Images */}
        <div className="space-y-3">
          <div className="bg-dark-800 rounded-2xl overflow-hidden aspect-square border border-dark-700">
            <img src={images[activeImg]} alt={product.title} className="w-full h-full object-contain p-4" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {images.map((img, i) => (
              <button key={i} onClick={() => setActiveImg(i)} className={`shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${activeImg === i ? 'border-brand-500' : 'border-dark-600'}`}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="space-y-5">
          <div>
            <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">{product.category}</p>
            <h1 className="font-display text-3xl font-bold text-white leading-tight">{product.title}</h1>
            <p className="text-gray-500 text-sm mt-1">{product.brand}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-3">
            <div className="flex text-yellow-400">{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}</div>
            <span className="text-gray-400 text-sm font-mono">{product.rating}/5</span>
            <span className={`badge ${product.stock > 20 ? 'bg-green-900/40 text-green-400 border border-green-800' : product.stock > 0 ? 'bg-yellow-900/40 text-yellow-400 border border-yellow-800' : 'bg-red-900/40 text-red-400 border border-red-800'}`}>
              {product.stock > 20 ? 'In Stock' : product.stock > 0 ? `${product.stock} left` : 'Out of Stock'}
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="font-display text-4xl font-bold text-brand-400">${discounted}</span>
            {product.discountPercentage > 1 && (
              <>
                <span className="text-gray-600 text-xl line-through">${product.price}</span>
                <span className="badge bg-brand-500/20 text-brand-400 border border-brand-500/30">
                  -{Math.round(product.discountPercentage)}% OFF
                </span>
              </>
            )}
          </div>

          <p className="text-gray-400 leading-relaxed text-sm">{product.description}</p>

          {/* Qty + CTA */}
          <div className="flex gap-3 items-center">
            <div className="flex items-center border border-dark-500 rounded-lg overflow-hidden">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 text-gray-400 hover:text-white hover:bg-dark-700 transition-colors">−</button>
              <span className="px-4 py-2 text-white font-mono text-sm border-x border-dark-500">{qty}</span>
              <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="px-3 py-2 text-gray-400 hover:text-white hover:bg-dark-700 transition-colors">+</button>
            </div>
            <button onClick={handleAddToCart} disabled={product.stock === 0} className="btn-primary flex-1 py-3 disabled:opacity-50 disabled:cursor-not-allowed">
              Add to Cart
            </button>
            <button onClick={() => dispatch(toggleWishlist(wishlistPayload))} className={`p-3 rounded-lg border transition-colors ${isWishlisted ? 'border-red-500 text-red-400 bg-red-900/20' : 'border-dark-500 text-gray-400 hover:border-red-500 hover:text-red-400'}`}>
              <svg className="w-5 h-5" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>

          {/* Meta */}
          <div className="border-t border-dark-700 pt-4 space-y-2">
            {[['SKU', product.sku || `SKU-${product.id}`], ['Warranty', product.warrantyInformation || '1 Year'], ['Shipping', product.shippingInformation || 'Ships in 1-3 days'], ['Return', product.returnPolicy || '30 days return']].map(([k, v]) => (
              <div key={k} className="flex gap-3 text-sm">
                <span className="text-gray-500 w-20 shrink-0">{k}:</span>
                <span className="text-gray-300">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      {product.reviews?.length > 0 && (
        <section className="mt-12 border-t border-dark-700 pt-8">
          <h2 className="font-display text-2xl font-semibold text-white mb-6">Customer Reviews</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {product.reviews.map((r, i) => (
              <div key={i} className="card p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-300 text-sm">{r.reviewerName}</span>
                  <div className="text-yellow-400 text-xs">{'★'.repeat(r.rating)}</div>
                </div>
                <p className="text-gray-500 text-sm">{r.comment}</p>
                <p className="text-gray-700 text-xs mt-2 font-mono">{new Date(r.date).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
