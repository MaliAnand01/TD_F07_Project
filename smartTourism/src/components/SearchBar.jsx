import { useState } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ onSearch, placeholder = 'Search...' }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch?.(query.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-[560px]">
      <div className="glass flex items-center gap-2.5 px-3 py-1.5">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent border-none outline-none text-slate-100 text-[0.9rem]"
        />
        {query && (
          <button type="button" onClick={() => { setQuery(''); onSearch?.(''); }}
            className="bg-transparent border-none text-slate-400 cursor-pointer flex">
            <X size={15} />
          </button>
        )}
        <button type="submit" className="btn !py-[0.4rem] !px-4">Search</button>
      </div>
    </form>
  );
}
