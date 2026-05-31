import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../redux/productSlice';

const options = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'discount', label: 'Best Discount' },
];

export default function SortDropdown() {
  const dispatch = useDispatch();
  const sort = useSelector((s) => s.products.filters.sort);

  return (
    <select
      value={sort}
      onChange={(e) => dispatch(setFilter({ sort: e.target.value }))}
      className="input-field text-sm w-auto min-w-[170px] cursor-pointer"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}
