import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/authSlice';
import { selectCartCount } from '../redux/cartSlice';
import SearchBar from './SearchBar';
import ThemeToggle from './ThemeToggle';
import { useState } from 'react';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector((s) => s.wishlist.items.length);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLink = ({ isActive }) =>
    `text-sm font-medium transition-colors ${isActive ? 'text-brand-400' : 'text-gray-400 hover:text-gray-100'}`;

  return (
    <nav className="sticky top-0 z-50 themed-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link to="/" className="shrink-0">
            <span className="font-display text-xl font-bold text-white tracking-tight">
              Shop<span className="text-brand-500">Nest</span>
            </span>
          </Link>

          {/* Search */}
          <div className="hidden md:block flex-1 max-w-md">
            <SearchBar placeholder="Search products..." redirectToProducts />
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            <NavLink to="/" end className={navLink}>Home</NavLink>
            <NavLink to="/products" className={navLink}>Shop</NavLink>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <ThemeToggle className="hidden md:flex" />
            {/* Wishlist */}
            <Link to="/wishlist" className="relative p-2 text-gray-400 hover:text-brand-400 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-gray-400 hover:text-brand-400 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Auth */}
            {user ? (
              <div className="flex items-center gap-2">
                <Link to="/profile" className="text-sm text-gray-300 hover:text-brand-400 transition-colors hidden md:block">
                  {user.firstName}
                </Link>
                <button onClick={() => { dispatch(logout()); navigate('/'); }} className="btn-outline text-xs py-1.5 px-3 hidden md:block">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-primary text-sm py-2 px-4 hidden md:block">
                Login
              </Link>
            )}

            {/* Mobile menu */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {menuOpen && (
          <div className="md:hidden border-t py-4 space-y-3 animate-fade-in" style={{ borderColor: 'var(--border)' }}>
            <SearchBar placeholder="Search..." />
            <div className="flex items-center justify-between px-1">
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Theme</span>
              <ThemeToggle />
            </div>
            <NavLink to="/" end className={navLink} onClick={() => setMenuOpen(false)}>Home</NavLink>
            <NavLink to="/products" className={navLink} onClick={() => setMenuOpen(false)}>Shop</NavLink>
            {user ? (
              <>
                <Link to="/profile" className="block text-sm text-gray-400" onClick={() => setMenuOpen(false)}>{user.firstName}'s Profile</Link>
                <button onClick={() => { dispatch(logout()); navigate('/'); setMenuOpen(false); }} className="btn-outline text-sm w-full">Logout</button>
              </>
            ) : (
              <Link to="/login" className="btn-primary block text-center text-sm" onClick={() => setMenuOpen(false)}>Login</Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
