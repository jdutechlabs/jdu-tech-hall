// src/components/OrderConfirmationPage.tsx
// Post-checkout receipt with order reference, items, delivery address and totals.

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2, Copy, Check, MapPin, Package, Truck, Wallet,
  Mail, Phone, Printer,
} from 'lucide-react';
import { formatPi, formatSecondaryPrice, toPi } from '../lib/converter';
import { useCountry } from '../hooks/useCountry';
import {
  ORDER_STORAGE_KEY, PAYMENT_LABELS, type OrderSummary,
} from '../data/order';

export default function OrderConfirmationPage() {
  const navigate = useNavigate();
  const { currency, rates } = useCountry();
  const [order, setOrder] = useState<OrderSummary | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(ORDER_STORAGE_KEY);
      if (raw) setOrder(JSON.parse(raw));
    } catch { /* ignore */ }
  }, []);

  const copyRef = async () => {
    if (!order) return;
    try {
      await navigator.clipboard.writeText(order.reference);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard unavailable */ }
  };

  if (!order) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-xl font-bold text-white">No recent order found</h1>
        <p className="mt-2 text-sm text-slate-400">Once you place an order, the details will appear here.</p>
        <button
          onClick={() => navigate('/')}
          className="mt-6 px-5 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-colors"
        >
          Back to store
        </button>
      </main>
    );
  }

  const eta = new Date(order.placedAt);
  eta.setDate(eta.getDate() + 3);

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Success header */}
      <div className="text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
          <CheckCircle2 size={32} className="text-emerald-400" />
        </div>
        <h1 className="mt-5 text-2xl sm:text-3xl font-bold text-white">Order confirmed</h1>
        <p className="mt-2 text-sm text-slate-400">
          Thanks {order.shipping.fullName.split(' ')[0]} — we've received your order and will contact you shortly.
        </p>

        <button
          onClick={copyRef}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/60 border border-slate-600/50 hover:border-orange-500/50 transition-colors"
        >
          <span className="text-xs text-slate-400">Order reference</span>
          <span className="text-sm font-bold text-orange-400 tracking-wider">{order.reference}</span>
          {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} className="text-slate-400" />}
        </button>
      </div>

      {/* Delivery timeline */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { icon: CheckCircle2, label: 'Order placed', sub: new Date(order.placedAt).toLocaleDateString(), done: true },
          { icon: Package, label: 'Packed', sub: 'Within 24 hours', done: false },
          { icon: Truck, label: 'Out for delivery', sub: eta.toLocaleDateString(), done: false },
        ].map(({ icon: Icon, label, sub, done }) => (
          <div key={label} className={`flex items-start gap-3 p-4 rounded-xl border ${done ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-slate-700/50 bg-slate-800/30'}`}>
            <Icon size={18} className={done ? 'text-emerald-400' : 'text-slate-500'} />
            <div>
              <p className="text-sm font-medium text-white">{label}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">{sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Items */}
        <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 overflow-hidden">
          <div className="p-5 border-b border-slate-700/50">
            <h2 className="text-base font-semibold text-white">Order items</h2>
          </div>
          <div className="divide-y divide-slate-700/40">
            {order.items.map((it, i) => (
              <div key={`${it.id}-${i}`} className="flex gap-3 p-4">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-slate-900/50 shrink-0">
                  <img src={it.imageUrl} alt={it.name} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-white leading-snug">{it.name}</p>
                  {it.variant && (
                    <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1.5">
                      <span
                        className="inline-block w-2.5 h-2.5 rounded-full ring-1 ring-slate-600"
                        style={{ background: it.variantHex ?? '#333' }}
                      />
                      {it.variant}
                    </p>
                  )}
                  <p className="text-[11px] text-slate-400 mt-1">Qty {it.qty}</p>
                </div>
                <p className="text-sm font-semibold text-white shrink-0">
                  {formatPi(toPi(it.priceUsd * it.qty, 'USD', rates))}
                </p>
              </div>
            ))}
          </div>
          <div className="p-5 border-t border-slate-700/50 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Subtotal</span>
              <span className="text-white">{formatPi(toPi(order.subtotalUsd, 'USD', rates))}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Delivery</span>
              <span className={order.shippingUsd === 0 ? 'text-emerald-400' : 'text-white'}>
                {order.shippingUsd === 0 ? 'Free' : formatPi(toPi(order.shippingUsd, 'USD', rates))}
              </span>
            </div>
            <div className="flex justify-between items-baseline pt-2 border-t border-slate-700/50">
              <span className="text-sm font-semibold text-white">Order total</span>
              <span className="text-lg font-bold bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent">
                {formatPi(toPi(order.totalUsd, 'USD', rates))}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 text-right">{formatSecondaryPrice(order.totalUsd, currency, rates)}</p>
          </div>
        </div>

        {/* Delivery + payment */}
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-5">
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={16} className="text-orange-400" />
              <h2 className="text-base font-semibold text-white">Delivery address</h2>
            </div>
            <div className="text-sm text-slate-400 space-y-0.5">
              <p className="text-white font-medium">{order.shipping.fullName}</p>
              <p>{order.shipping.addressLine1}</p>
              {order.shipping.addressLine2 && <p>{order.shipping.addressLine2}</p>}
              <p>{order.shipping.city}, {order.shipping.state} {order.shipping.postalCode ?? ''}</p>
              <p>{order.shipping.country}</p>
              <div className="pt-2.5 space-y-1">
                <p className="flex items-center gap-2 text-xs"><Phone size={12} /> {order.shipping.phone}</p>
                <p className="flex items-center gap-2 text-xs"><Mail size={12} /> {order.shipping.email}</p>
              </div>
              {order.shipping.notes && (
                <p className="text-xs pt-2 border-t border-slate-700/40 mt-2.5">
                  <span className="text-slate-500">Note: </span>{order.shipping.notes}
                </p>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Wallet size={16} className="text-cyan-400" />
              <h2 className="text-base font-semibold text-white">Payment</h2>
            </div>
            <p className="text-sm text-white">{PAYMENT_LABELS[order.payment]}</p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-full px-2.5 py-0.5">
              Awaiting payment — nothing charged yet
            </p>
            <p className="text-[11px] text-slate-500 mt-2.5">
              Rate locked at the Pi GCV. Payment instructions will be sent to {order.shipping.email}. No Pi has been deducted from your wallet.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => window.print()}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-800/60 border border-slate-600/50 hover:border-slate-500 text-sm text-slate-200 transition-colors"
            >
              <Printer size={15} /> Print receipt
            </button>
            <button
              onClick={() => navigate('/')}
              className="flex-1 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-colors"
            >
              Continue shopping
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
