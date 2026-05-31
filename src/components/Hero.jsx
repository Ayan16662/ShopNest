import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-[520px] flex items-center overflow-hidden border-b" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
      {/* BG grid */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'linear-gradient(rgba(249,115,22,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.3) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      {/* Glow */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-brand-700/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl animate-slide-up">
          <span className="badge bg-brand-500/20 text-brand-400 border border-brand-500/30 mb-4 inline-block">
            New Arrivals 2025 🔥
          </span>
          <h1 className="font-display text-5xl md:text-6xl font-bold leading-tight mb-6" style={{ color: 'var(--text-primary)' }}>
            Discover<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">
              Premium
            </span>{' '}Products
          </h1>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            Curated selection of top-rated products across every category. Quality guaranteed, delivered fast.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link to="/products" className="btn-primary text-base px-8 py-3">
              Shop Now →
            </Link>
            <Link to="/products?category=smartphones" className="btn-outline text-base px-8 py-3">
              View Deals
            </Link>
          </div>
          <div className="flex gap-8 mt-10">
            {[['500+', 'Products'], ['4.8★', 'Avg Rating'], ['Free', 'Shipping']].map(([val, label]) => (
              <div key={label}>
                <p className="font-display text-2xl font-bold text-brand-400">{val}</p>
                <p className="text-gray-500 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
