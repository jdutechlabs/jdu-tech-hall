import { CATEGORIES } from '../data/products';

interface Props {
  activeCategory: string | null;
  onSelect: (category: string | null) => void;
}

export default function CategoryPills({ activeCategory, onSelect }: Props) {
  return (
    <div className="flex overflow-x-auto space-x-2 mb-6 pb-1 scrollbar-hide">
      <button
        onClick={() => onSelect(null)}
        className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
          activeCategory === null
            ? 'bg-orange-600/20 text-orange-400 border border-orange-500/30'
            : 'bg-slate-800/40 text-slate-400 hover:text-white border border-slate-600/40 hover:border-slate-500/60'
        }`}
      >
        All
      </button>
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category === activeCategory ? null : category)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
            activeCategory === category
              ? 'bg-orange-600/20 text-orange-400 border border-orange-500/30'
              : 'bg-slate-800/40 text-slate-400 hover:text-white border border-slate-600/40 hover:border-slate-500/60'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}