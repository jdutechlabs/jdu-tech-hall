import { useState, useEffect } from 'react';
import { X, Trash2 } from 'lucide-react';

type CartItem = {
  id: string;
  name: string;
  priceUsd: number;
  qty: number;
};

type Props = {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onItemRemove: (id: string) => void;
};

export default function CartDrawer({ isOpen, items, onClose, onItemRemove }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(isOpen);
  }, [isOpen]);

  if (!visible) return null;

  const total = items.reduce((sum, item) => sum + item.priceUsd * item.qty, 0);

  return (
    <div className="fixed inset-0 z-[90] flex">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />
      {/* Drawer */}
      <div className="relative ml-auto w-full max-w-md h-full bg-slate-900/95 backdrop-blur-xl border-l border-slate-700/50 shadow-2xl flex flex-col animate-slide-in-right">
        <div className="flex justify-between items-center p-4 border-b border-slate-700/50">
          <h3 className="text-lg font-semibold text-white">Your Cart</h3>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white transition-colors" aria-label="Close cart">
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <p className="text-slate-500 text-center mt-10">Your cart is empty.</p>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li key={item.id} className="flex justify-between items-center p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
                  <div className="min-w-0 flex-1">
                    <strong className="text-sm text-white block truncate">{item.name}</strong>
                    <span className="text-xs text-slate-400">
                      {item.qty} × ${item.priceUsd.toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={() => onItemRemove(item.id)}
                    className="ml-3 p-1.5 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded transition-colors"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {items.length > 0 && (
          <div className="p-4 border-t border-slate-700/50 space-y-3">
            <div className="flex justify-between items-center text-white font-bold">
              <span>Total:</span>
              <span>${total.toLocaleString()}</span>
            </div>
            <button className="w-full py-3 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-medium transition-all shadow-lg shadow-orange-600/20">
              Checkout with Pi
            </button>
          </div>
        )}
      </div>
    </div>
  );
}