import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-130px)] flex flex-col items-center justify-center text-center px-4">
      <p className="font-display text-8xl font-bold text-dark-600 select-none">404</p>
      <h1 className="font-display text-3xl font-bold text-white mt-4 mb-3">Page Not Found</h1>
      <p className="text-gray-500 mb-8 max-w-sm">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="btn-primary px-8 py-3">Back to Home</Link>
    </div>
  );
}
