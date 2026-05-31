import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateQty, clearCart, selectCartTotal } from '../redux/cartSlice';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Cart() {
  const dispatch = useDispatch();
  const { items } = useSelector((s) => s.cart);
  const total = useSelector(selectCartTotal);

  const handleCheckout = () => {
    dispatch(clearCart());
    toast.success('Order placed successfully! 🎉');
  };

  if (!items.length) return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <p className="text-6xl mb-6">🛒</p>
      <h2 className="font-display text-2xl text-white mb-3">Your cart is empty</h2>
      <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
      <Link to="/products" className="btn-primary px-8 py-3">Start Shopping</Link>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-display text-3xl font-bold text-white mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const discounted = (item.price * (1 - item.discountPercentage / 100)).toFixed(2);
            return (
              <div key={item.id} className="card p-4 flex gap-4 animate-fade-in">
                <img src={item.thumbnail} alt={item.title} className="w-20 h-20 object-cover rounded-xl bg-dark-700 shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-gray-200 font-medium text-sm leading-snug line-clamp-2">{item.title}</h3>
                  <p className="text-brand-400 font-semibold mt-1">${discounted}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center border border-dark-500 rounded-lg overflow-hidden">
                      <button onClick={() => dispatch(updateQty({ id: item.id, qty: item.quantity - 1 }))} className="px-2 py-1 text-gray-400 hover:text-white hover:bg-dark-700 text-sm">−</button>
                      <span className="px-3 py-1 text-white font-mono text-sm border-x border-dark-500">{item.quantity}</span>
                      <button onClick={() => dispatch(updateQty({ id: item.id, qty: item.quantity + 1 }))} className="px-2 py-1 text-gray-400 hover:text-white hover:bg-dark-700 text-sm">+</button>
                    </div>
                    <button onClick={() => dispatch(removeFromCart(item.id))} className="text-gray-600 hover:text-red-400 transition-colors text-xs">Remove</button>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-white font-semibold">${(discounted * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="font-display text-xl font-semibold text-white mb-5">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span className="text-green-400">Free</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Tax (8%)</span>
                <span>${(total * 0.08).toFixed(2)}</span>
              </div>
              <div className="border-t border-dark-600 pt-3 flex justify-between text-white font-semibold text-base">
                <span>Total</span>
                <span>${(total * 1.08).toFixed(2)}</span>
              </div>
            </div>
            <button onClick={handleCheckout} className="btn-primary w-full py-3 mt-6 text-base">
              Checkout →
            </button>
            <Link to="/products" className="block text-center text-gray-500 text-sm mt-3 hover:text-brand-400 transition-colors">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
