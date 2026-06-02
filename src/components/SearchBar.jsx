import { useState } from 'react';

export default function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  const handleChange = (e) => {
    setQuery(e.target.value);
    if (e.target.value === '') onSearch('');
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-2xl mx-auto">
      <div className="relative flex items-center">
        <span className="absolute left-4 text-amber-400 text-lg pointer-events-none">🔍</span>
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Search recipes... e.g. pasta, chicken, curry"
          className="w-full pl-12 pr-28 py-4 rounded-2xl border-2 border-amber-200 bg-white text-amber-900 placeholder-amber-300 text-base font-body focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all shadow-sm"
        />
        <button
          type="submit"
          disabled={loading}
          className="absolute right-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-300 text-white text-sm font-semibold rounded-xl transition-all active:scale-95"
        >
          {loading ? '...' : 'Search'}
        </button>
      </div>
    </form>
  );
}
