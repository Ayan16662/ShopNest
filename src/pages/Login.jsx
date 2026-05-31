import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginAsync } from '../redux/authSlice';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading, error } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ username: 'emilys', password: 'emilyspass' }); // DummyJSON demo user

  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (user) navigate(from, { replace: true });
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginAsync(form));
  };

  return (
    <div className="min-h-[calc(100vh-130px)] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="card p-8 animate-slide-up">
          <div className="text-center mb-8">
            <span className="font-display text-3xl font-bold text-white">Shop<span className="text-brand-500">Nest</span></span>
            <p className="text-gray-500 text-sm mt-2">Sign in to your account</p>
          </div>

          {/* Demo hint */}
          <div className="bg-brand-500/10 border border-brand-500/30 rounded-lg p-3 mb-6 text-xs text-brand-300 font-mono">
            Demo: username <strong>emilys</strong> / password <strong>emilyspass</strong>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Username</label>
              <input
                type="text"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="input-field"
                required
              />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 mt-2 disabled:opacity-60">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-brand-400 hover:text-brand-300">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
