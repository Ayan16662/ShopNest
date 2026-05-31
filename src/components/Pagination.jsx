import { useDispatch, useSelector } from 'react-redux';
import { setPage } from '../redux/productSlice';

export default function Pagination() {
  const dispatch = useDispatch();
  const { page, limit } = useSelector((s) => s.products.pagination);
  const total = useSelector((s) => s.products.total);
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;

  const pages = Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
    if (totalPages <= 7) return i + 1;
    if (page <= 4) return i + 1;
    if (page >= totalPages - 3) return totalPages - 6 + i;
    return page - 3 + i;
  });

  return (
    <div className="flex items-center justify-center gap-2 py-8">
      <button
        onClick={() => dispatch(setPage(page - 1))}
        disabled={page === 1}
        className="px-3 py-2 rounded-lg bg-dark-700 border border-dark-500 disabled:opacity-30 hover:border-brand-500 transition-colors text-sm"
      >
        ←
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => dispatch(setPage(p))}
          className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
            p === page
              ? 'bg-brand-500 text-white'
              : 'bg-dark-700 border border-dark-500 hover:border-brand-500 text-gray-400'
          }`}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => dispatch(setPage(page + 1))}
        disabled={page === totalPages}
        className="px-3 py-2 rounded-lg bg-dark-700 border border-dark-500 disabled:opacity-30 hover:border-brand-500 transition-colors text-sm"
      >
        →
      </button>
    </div>
  );
}
