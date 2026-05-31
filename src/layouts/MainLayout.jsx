import { Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectTheme } from '../redux/themeSlice';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function MainLayout() {
  const mode = useSelector(selectTheme);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg-base)', color: 'var(--text-primary)' }}>
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ToastContainer
        position="bottom-right"
        theme={mode === 'dark' ? 'dark' : 'light'}
        toastStyle={{
          background: 'var(--toast-bg)',
          border: '1px solid var(--toast-border)',
          color: 'var(--toast-color)',
          fontFamily: '"DM Sans", sans-serif',
        }}
        autoClose={2500}
      />
    </div>
  );
}
