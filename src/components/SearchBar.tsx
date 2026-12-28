import { useState } from 'react';
import { Search } from 'lucide-react';

export default function SearchBar({ query, onSearch }: {
  query: string;
  onSearch: (value: string) => void;
}) {
  const [inputQuery, setInputQuery] = useState(query);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-6">
      <div className="relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={inputQuery}
          onChange={handleChange}
          placeholder="Search for products..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/60 backdrop-blur-md border border-slate-600/40 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all"
        />
      </div>
    </div>
  );
}