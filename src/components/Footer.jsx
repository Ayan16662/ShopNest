import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t mt-16" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <span className="font-display text-2xl font-bold">Shop<span className="text-brand-500">Nest</span></span>
            <p className="text-gray-500 text-sm mt-3 leading-relaxed">Premium products, delivered to your door. Shop smarter, live better.</p>
          </div>
          <div>
            <h4 className="text-gray-300 font-medium mb-4">Shop</h4>
            <ul className="space-y-2">
              {['All Products', 'New Arrivals', 'Best Sellers', 'Sale'].map(l => (
                <li key={l}><Link to="/products" className="text-gray-500 hover:text-brand-400 text-sm transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-gray-300 font-medium mb-4">Account</h4>
            <ul className="space-y-2">
              {[['Login', '/login'], ['Profile', '/profile'], ['Wishlist', '/wishlist'], ['Cart', '/cart']].map(([l, p]) => (
                <li key={l}><Link to={p} className="text-gray-500 hover:text-brand-400 text-sm transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-gray-300 font-medium mb-4">Connect</h4>
            <div className="flex gap-3">
              {['Twitter', 'Instagram', 'GitHub'].map(s => (
                <a key={s} href="#" className="w-9 h-9 bg-dark-700 border border-dark-600 rounded-lg flex items-center justify-center text-gray-500 hover:text-brand-400 hover:border-brand-500 transition-all text-xs">
                  {s[0]}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-dark-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-gray-600 text-xs font-mono">© 2025 ShopNest. All rights reserved.</p>
          <p className="text-gray-600 text-xs">Ay@n</p>
        </div>
      </div>
    </footer>
  );
}
