// src/components/ProductCard.tsx
// Glassy prism product card with Pi GCV price + local/USD secondary line

import { useState } from 'react';
import type { Product } from '../data/products';
import { useCountry } from '../hooks/useCountry';
import { useToast } from '../hooks/useToast';
import { formatPi, formatSecondaryPrice, toPi } from '../lib/converter';
import { Plus } from 'lucide-react';

interface Props {
  product: Product;
  onAddToCart: (product: Product) => void;
}

function svgFallback(name: string): string {
  const initials = name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%23F68B1E'/><stop offset='0.5' stop-color='%236366f1'/><stop offset='1' stop-color='%2322d3ee'/></linearGradient></defs><rect width='400' height='300' fill='url(%23g)' opacity='0.25'/><text x='50%' y='50%' font-family='sans-serif' font-size='64' font-weight='bold' fill='%23ffffff' text-anchor='middle' dominant-baseline='middle'>${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${svg}`;
}

const CONDITION_STYLES: Record<string, string> = {
  'Brand New': 'bg-emerald-900/40 text-emerald-400 border-emerald-500/30',
  'Sealed Carton': 'bg-blue-900/40 text-blue-400 border-blue-500/30',
  'Factory Wrapped': 'bg-purple-900/40 text-purple-400 border-purple-500/30',
};

export default function ProductCard({ product, onAddToCart }: Props) {
  const { currency, rates } = useCountry();
  const { showToast } = useToast();
  const [imgSrc, setImgSrc] = useState(product.imageUrl);

  const piPrice = toPi(product.priceUsd, 'USD', rates);
  const secondaryLine = formatSecondaryPrice(product.priceUsd, currency, rates);

  const handleAdd = () => {
    onAddToCart(product);
    showToast(`${product.name} added to cart`, 'success');
  };

  const conditionClass = CONDITION_STYLES[product.condition ?? ''] ?? 'bg-slate-800/60 text-slate-300 border-slate-600/40';

  return (
    <div className="group relative bg-slate-800/40 backdrop-blur-md border border-slate-600/40 rounded-xl overflow-hidden shadow-lg hover:border-orange-500/50 hover:shadow-orange-500/10 transition-all">
      {/* Prism gradient accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

      <div className="relative aspect-[4/3] overflow-hidden bg-slate-900/50">
        <img
          src={imgSrc}
          alt={product.name}
          onError={() => setImgSrc(svgFallback(product.name))}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Brand badge */}
        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-900/70 backdrop-blur-sm text-slate-300 border border-slate-600/50">
          {product.brand}
        </span>
        {/* Condition badge */}
        {product.condition && (
          <span className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${conditionClass}`}>
            {product.condition}
          </span>
        )}
      </div>

      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-base text-white leading-tight line-clamp-1">{product.name}</h3>
        <p className="text-xs text-slate-400 line-clamp-2 min-h-[2rem]">{product.description}</p>

        <div className="pt-1">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent">
              {formatPi(piPrice)}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">{secondaryLine}</p>
        </div>

        <button
          onClick={handleAdd}
          className="w-full mt-2 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-orange-600/90 hover:bg-orange-600 text-white text-sm font-medium transition-all shadow-lg shadow-orange-600/20"
        >
          <Plus size={16} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}