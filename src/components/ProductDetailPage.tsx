// src/components/ProductDetailPage.tsx
// Jumia-style product detail page: gallery, brand-accurate colour picker, qty,
// price in Pi with secondary currency, and add-to-cart.

import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft, Minus, Plus, ShoppingCart, Truck, ShieldCheck,
  RefreshCw, Star, Check, MapPin, Package,
} from 'lucide-react';
import type { Product } from '../data/products';
import { getVariants } from '../data/variants';
import { useCountry } from '../hooks/useCountry';
import { useCart } from '../hooks/useCart';
import { useToast } from '../hooks/useToast';
import { formatPi, formatSecondaryPrice, toPi } from '../lib/converter';

interface Props {
  product: Product;
  related: Product[];
  onViewProduct: (id: string) => void;
}

const CONDITION_TONE: Record<string, string> = {
  'Brand New': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'Sealed Carton': 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  'Factory Wrapped': 'bg-violet-500/15 text-violet-300 border-violet-500/30',
};

export default function ProductDetailPage({ product, related, onViewProduct }: Props) {
  const navigate = useNavigate();
  const { currency, rates } = useCountry();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const variants = useMemo(() => getVariants(product.id, product.brand), [product.id, product.brand]);
  const [selected, setSelected] = useState(variants[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const piPrice = toPi(product.priceUsd, 'USD', rates);
  const secondary = formatSecondaryPrice(product.priceUsd, currency, rates);

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      priceUsd: product.priceUsd,
      imageUrl: product.imageUrl,
      condition: product.condition,
      variant: selected.name,
      variantHex: selected.hex,
    });
    showToast(`${product.name} (${selected.name}) added to cart`, 'success');
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-400 mb-5 flex-wrap">
        <button onClick={() => navigate('/')} className="hover:text-orange-400 transition-colors">Home</button>
        <span className="text-slate-600">/</span>
        <button onClick={() => navigate(`/?category=${encodeURIComponent(product.category)}`)} className="hover:text-orange-400 transition-colors">
          {product.category}
        </button>
        <span className="text-slate-600">/</span>
        <span className="text-slate-300 truncate max-w-[45vw]">{product.name}</span>
      </nav>

      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors mb-5"
      >
        <ChevronLeft size={16} /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px] gap-8 lg:gap-12">
        {/* ── Gallery ─────────────────────────────────────────── */}
        <div className="space-y-4">
          <div className="relative rounded-2xl overflow-hidden border border-slate-700/50 bg-slate-900/40 aspect-[4/3]">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-900/80 backdrop-blur-sm text-slate-200 border border-slate-600/50">
              {product.brand}
            </span>
            {product.condition && (
              <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold border backdrop-blur-sm ${CONDITION_TONE[product.condition] ?? 'bg-slate-800/80 text-slate-300 border-slate-600/40'}`}>
                {product.condition}
              </span>
            )}
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: Truck, label: 'Fast delivery', sub: '2–5 working days' },
              { icon: ShieldCheck, label: 'Secure payment', sub: 'Pi GCV locked' },
              { icon: RefreshCw, label: '7-day returns', sub: 'On sealed items' },
              { icon: Package, label: 'Warranty', sub: '12-month cover' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/40 border border-slate-700/40">
                <Icon size={17} className="text-orange-400 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-white leading-tight">{label}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-5">
            <h3 className="text-sm font-semibold text-white mb-2">Product details</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{product.description}</p>
            <div className="mt-4 pt-4 border-t border-slate-700/40 grid grid-cols-2 gap-y-3 text-xs">
              <div>
                <p className="text-slate-500">Brand</p>
                <p className="text-slate-200 font-medium mt-0.5">{product.brand}</p>
              </div>
              <div>
                <p className="text-slate-500">Category</p>
                <p className="text-slate-200 font-medium mt-0.5">{product.category}</p>
              </div>
              <div>
                <p className="text-slate-500">Availability</p>
                <p className="text-emerald-400 font-medium mt-0.5">In stock</p>
              </div>
              <div>
                <p className="text-slate-500">Delivery</p>
                <p className="text-slate-200 font-medium mt-0.5">Nationwide</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Buy panel ───────────────────────────────────────── */}
        <div className="lg:sticky lg:top-24 h-fit space-y-4">
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-5 space-y-5">
            <div>
              <p className="text-xs text-slate-400 mb-1">{product.brand}</p>
              <h1 className="text-xl font-bold text-white leading-snug">{product.name}</h1>
              <div className="flex items-center gap-2 mt-2.5">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={13} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[11px] text-slate-400">4.7 · 128 reviews</span>
              </div>
            </div>

            {/* Price */}
            <div className="rounded-xl bg-slate-900/50 border border-slate-700/40 p-4">
              <p className="text-[11px] text-slate-500 mb-1">Price (locked GCV)</p>
              <p className="text-3xl font-extrabold bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent leading-none">
                {formatPi(piPrice)}
              </p>
              <p className="text-xs text-slate-400 mt-1.5">{secondary}</p>
            </div>

            {/* Colour picker */}
            <div>
              <div className="flex items-baseline justify-between mb-2.5">
                <p className="text-xs font-semibold text-slate-300 uppercase tracking-wide">Colour / Finish</p>
                <p className="text-xs text-slate-400">{selected.name}</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {variants.map((v) => {
                  const active = v.name === selected.name;
                  return (
                    <button
                      key={v.name}
                      onClick={() => setSelected(v)}
                      title={v.name}
                      aria-label={v.name}
                      aria-pressed={active}
                      className={`relative w-11 h-11 rounded-full p-[3px] transition-all ${
                        active
                          ? 'ring-2 ring-orange-500 ring-offset-2 ring-offset-slate-900 scale-105'
                          : 'ring-1 ring-slate-600 hover:ring-slate-400'
                      }`}
                    >
                      <span
                        className="block w-full h-full rounded-full shadow-inner"
                        style={{
                          background: v.hex2
                            ? `linear-gradient(135deg, ${v.hex} 0%, ${v.hex} 48%, ${v.hex2} 52%, ${v.hex2} 100%)`
                            : v.hex,
                        }}
                      />
                      {active && (
                        <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-orange-400 whitespace-nowrap">
                          {v.name}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {selected.note && (
                <p className="mt-8 text-[11px] text-slate-500 leading-relaxed">{selected.note}</p>
              )}
            </div>

            {/* Quantity */}
            <div>
              <p className="text-xs font-semibold text-slate-300 uppercase tracking-wide mb-2.5">Quantity</p>
              <div className="inline-flex items-center gap-1 rounded-xl border border-slate-600/50 bg-slate-900/50 p-1">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                  className="p-2 rounded-lg text-slate-300 hover:bg-slate-700/60 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus size={15} />
                </button>
                <span className="w-9 text-center text-sm font-semibold text-white">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="p-2 rounded-lg text-slate-300 hover:bg-slate-700/60 transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>

            {/* Add to cart */}
            <button
              onClick={handleAdd}
              className={`w-full py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-lg ${
                added
                  ? 'bg-emerald-600 text-white shadow-emerald-600/25'
                  : 'bg-orange-600 hover:bg-orange-700 text-white shadow-orange-600/25'
              }`}
            >
              {added ? <><Check size={17} /> Added to cart</> : <><ShoppingCart size={17} /> Add to Cart</>}
            </button>

            <button
              onClick={() => {
                handleAdd();
                navigate('/checkout');
              }}
              className="w-full py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white transition-all shadow-lg shadow-orange-500/20"
            >
              Buy Now
            </button>

            <div className="flex items-start gap-2 text-[11px] text-slate-500 leading-relaxed pt-1">
              <MapPin size={13} className="shrink-0 mt-0.5 text-slate-500" />
              <span>Delivery nationwide. Free delivery on orders above $500. All prices locked at the Pi GCV rate.</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Related products ──────────────────────────────────── */}
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-lg font-bold text-white mb-4">You might also like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {related.slice(0, 5).map((p) => (
              <button
                key={p.id}
                onClick={() => onViewProduct(p.id)}
                className="group text-left rounded-xl border border-slate-700/50 bg-slate-800/30 overflow-hidden hover:border-orange-500/50 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-900/50">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-2.5">
                  <p className="text-[11px] text-slate-400 truncate">{p.brand}</p>
                  <p className="text-xs text-white line-clamp-2 leading-snug mt-0.5">{p.name}</p>
                  <p className="text-xs font-semibold text-orange-400 mt-1.5">
                    {formatPi(toPi(p.priceUsd, 'USD', rates))}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
