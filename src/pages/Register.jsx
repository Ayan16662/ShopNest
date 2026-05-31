import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // DummyJSON doesn't support real registration — simulate it
    toast.success('Account created! Please login with demo credentials.');
    navigate('/login');
  };

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="min-h-[calc(100vh-130px)] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="card p-8 animate-slide-up">
          <div className="text-center mb-8">
            <span className="font-display text-3xl font-bold text-white">Shop<span className="text-brand-500">Nest</span></span>
            <p className="text-gray-500 text-sm mt-2">Create your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">First Name</label>
                <input type="text" value={form.firstName} onChange={update('firstName')} className="input-field" required />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Last Name</label>
                <input type="text" value={form.lastName} onChange={update('lastName')} className="input-field" required />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Email</label>
              <input type="email" value={form.email} onChange={update('email')} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Password</label>
              <input type="password" value={form.password} onChange={update('password')} className="input-field" minLength={6} required />
            </div>
            <button type="submit" className="btn-primary w-full py-3 mt-2">Create Account</button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-400 hover:text-brand-300">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
