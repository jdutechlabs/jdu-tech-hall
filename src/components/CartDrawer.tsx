// src/components/CartDrawer.tsx
// Full-featured cart drawer with thumbnails, colour/variant display, qty controls,
// Pi GCV subtotal and a path into the checkout flow.

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2, Minus, Plus, ChevronRight } from 'lucide-react';
import { useCountry } from '../hooks/useCountry';
import { formatPi, formatSecondaryPrice, toPi } from '../lib/converter';
import type { CartItem } from '../hooks/useCart';

type Props = {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onItemRemove: (lineKey: string) => void;
  onUpdateQty: (lineKey: string, delta: number) => void;
};

function svgFallback(name: string): string {
  const initials = name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='60'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%23F68B1E'/><stop offset='1' stop-color='%236366f1'/></linearGradient></defs><rect width='80' height='60' fill='url(%23g)' opacity='0.3'/><text x='50%' y='50%' font-family='sans-serif' font-size='20' font-weight='bold' fill='%23fff' text-anchor='middle' dominant-baseline='middle'>${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${svg}`;
}

export default function CartDrawer({ isOpen, items, onClose, onItemRemove, onUpdateQty }: Props) {
  const [visible, setVisible] = useState(false);
  const { currency, rates } = useCountry();

  useEffect(() => {
    setVisible(isOpen);
  }, [isOpen]);

  // Escape key handler
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  if (!visible) return null;

  const totalUsd = items.reduce((sum, item) => sum + item.priceUsd * item.qty, 0);
  const totalPi = toPi(totalUsd, 'USD', rates);
  const secondaryTotal = formatSecondaryPrice(totalUsd, currency, rates);

  return (
    <div className="fixed inset-0 z-[100] flex">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />
      {/* Drawer panel */}
      <div className="relative ml-auto w-full max-w-md h-full bg-slate-900/95 backdrop-blur-xl border-l border-slate-700/50 shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-slate-700/50 shrink-0">
          <h3 className="text-lg font-semibold text-white">Your Cart ({items.length})</h3>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors" aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="text-center mt-12">
              <p className="text-slate-500 text-sm">Your cart is empty.</p>
              <button onClick={onClose} className="mt-4 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold transition-colors">
                Continue shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.lineKey} className="flex gap-3 p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
                {/* Thumbnail */}
                <img
                  src={item.imageUrl ?? svgFallback(item.name)}
                  onError={(e) => { (e.target as HTMLImageElement).src = svgFallback(item.name); }}
                  alt={item.name}
                  className="w-16 h-12 object-cover rounded-md shrink-0 bg-slate-900/50"
                />
                {/* Details */}
                <div className="min-w-0 flex-1">
                  <strong className="text-sm text-white block truncate">{item.name}</strong>
                  <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                    {item.variant && (
                      <span className="inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded text-[10px] text-slate-300 bg-slate-700/50 border border-slate-600/40">
                        <span
                          className="inline-block w-2.5 h-2.5 rounded-full ring-1 ring-slate-500"
                          style={{ background: item.variantHex ?? '#333' }}
                        />
                        {item.variant}
                      </span>
                    )}
                    {item.condition && (
                      <span className="inline-block px-1.5 py-0.5 rounded text-[9px] font-medium bg-emerald-900/40 text-emerald-400 border border-emerald-500/30">
                        {item.condition}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{formatPi(toPi(item.priceUsd, 'USD', rates))} each</p>
                  {/* Qty controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <button onClick={() => onUpdateQty(item.lineKey, -1)} className="p-1 rounded bg-slate-700/60 hover:bg-slate-600 text-slate-300 transition-colors" aria-label="Decrease quantity">
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-medium text-white w-6 text-center">{item.qty}</span>
                    <button onClick={() => onUpdateQty(item.lineKey, 1)} className="p-1 rounded bg-slate-700/60 hover:bg-slate-600 text-slate-300 transition-colors" aria-label="Increase quantity">
                      <Plus size={14} />
                    </button>
                    <button onClick={() => onItemRemove(item.lineKey)} className="ml-auto p-1.5 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded transition-colors" aria-label={`Remove ${item.name}`}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer totals */}
        {items.length > 0 && (
          <div className="p-4 border-t border-slate-700/50 space-y-2 shrink-0">
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-slate-400">GCV Subtotal:</span>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent">{formatPi(totalPi)}</span>
            </div>
            <p className="text-xs text-slate-400 text-right">{secondaryTotal}</p>
            <Link
              to="/checkout"
              onClick={onClose}
              className="w-full py-3 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-medium transition-all shadow-lg shadow-orange-600/20 mt-2 flex items-center justify-center gap-1.5"
            >
              Proceed to checkout <ChevronRight size={16} />
            </Link>
            <p className="text-[10px] text-slate-500 text-center">
              Delivery is calculated at checkout · Free above $500
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
