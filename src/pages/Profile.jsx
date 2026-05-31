import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user } = useSelector((s) => s.auth);
  const cartCount = useSelector((s) => s.cart.items.length);
  const wishlistCount = useSelector((s) => s.wishlist.items.length);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl font-bold text-white mb-8">My Profile</h1>

      <div className="card p-8 animate-fade-in">
        {/* Avatar */}
        <div className="flex items-center gap-5 mb-8 pb-8 border-b border-dark-700">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-brand-500/20 border-2 border-brand-500/40 shrink-0">
            {user?.image
              ? <img src={user.image} alt={user.firstName} className="w-full h-full object-cover" />
              : <div className="w-full h-full flex items-center justify-center font-display text-2xl text-brand-400">{user?.firstName?.[0]}</div>
            }
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-white">{user?.firstName} {user?.lastName}</h2>
            <p className="text-gray-500 text-sm">@{user?.username}</p>
            <p className="text-gray-500 text-sm">{user?.email}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[['Cart Items', cartCount, '/cart'], ['Wishlist', wishlistCount, '/wishlist'], ['Role', user?.role || 'user', null]].map(([label, value, link]) => (
            <div key={label} className="bg-dark-700 rounded-xl p-4 text-center">
              <p className="font-display text-2xl font-bold text-brand-400">{value}</p>
              <p className="text-gray-500 text-xs mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Details */}
        <div className="space-y-3 mb-8">
          {[
            ['Phone', user?.phone],
            ['Gender', user?.gender],
            ['Birth Date', user?.birthDate],
            ['Address', user?.address ? `${user.address.city}, ${user.address.country}` : null],
          ].filter(([, v]) => v).map(([k, v]) => (
            <div key={k} className="flex justify-between items-center text-sm py-2 border-b border-dark-700">
              <span className="text-gray-500">{k}</span>
              <span className="text-gray-300 capitalize">{v}</span>
            </div>
          ))}
        </div>

        <button onClick={() => { dispatch(logout()); navigate('/'); }} className="btn-outline w-full py-3 text-red-400 border-red-900 hover:border-red-500">
          Sign Out
        </button>
      </div>
    </div>
  );
}
