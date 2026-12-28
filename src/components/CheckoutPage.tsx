// src/components/CheckoutPage.tsx
// Two-step checkout: 1) delivery details (name + address), 2) payment method + review.

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft, ChevronRight, MapPin, CreditCard, Wallet, Landmark,
  Package, Check, Loader2, ShoppingBag,
} from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useCountry } from '../hooks/useCountry';
import { useToast } from '../hooks/useToast';
import { formatPi, formatSecondaryPrice, toPi } from '../lib/converter';
import {
  COUNTRY_STATES, ORDER_STORAGE_KEY, PAYMENT_LABELS, SHIPPING_FLAT_USD, makeOrderReference,
  type OrderSummary, type PaymentMethod, type ShippingDetails,
} from '../data/order';

const EMPTY: ShippingDetails = {
  fullName: '', phone: '', email: '', addressLine1: '',
  addressLine2: '', city: '', state: '', country: 'Nigeria', postalCode: '', notes: '',
};

const PAYMENTS: { key: PaymentMethod; icon: typeof Wallet; label: string; sub: string }[] = [
  { key: 'pi', icon: Wallet, label: 'Pay with Pi', sub: 'Locked GCV — we email you a secure payment link to settle in Pi' },
  { key: 'card', icon: CreditCard, label: 'Debit / Credit card', sub: 'Visa, Mastercard, Verve — secure link by email' },
  { key: 'transfer', icon: Landmark, label: 'Bank transfer', sub: 'We share our account details and confirm on receipt' },
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();
  const { currency, rates } = useCountry();
  const { showToast } = useToast();

  const [step, setStep] = useState<1 | 2>(1);
  const [form, setForm] = useState<ShippingDetails>(EMPTY);
  const [payment, setPayment] = useState<PaymentMethod>('pi');
  const [errors, setErrors] = useState<Partial<Record<keyof ShippingDetails, string>>>({});
  const [placing, setPlacing] = useState(false);

  const subtotalUsd = cartItems.reduce((s, i) => s + i.priceUsd * i.qty, 0);
  const shippingUsd = subtotalUsd >= 500 || subtotalUsd === 0 ? 0 : SHIPPING_FLAT_USD;
  const totalUsd = subtotalUsd + shippingUsd;

  const set = (k: keyof ShippingDetails, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = (): boolean => {
    const e: Partial<Record<keyof ShippingDetails, string>> = {};
    if (!form.fullName.trim()) e.fullName = 'Enter your full name';
    if (!/^[0-9+\-\s()]{7,}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = 'Enter a valid email address';
    if (!form.addressLine1.trim()) e.addressLine1 = 'Enter your street address';
    if (!form.city.trim()) e.city = 'Enter your city';
    if (!form.state.trim()) e.state = 'Select your state';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const goStep2 = () => {
    if (!validate()) {
      showToast('Please complete the highlighted fields', 'error');
      return;
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const placeOrder = async () => {
    setPlacing(true);

    // NOTE: No real Pi is deducted here. The Pi SDK payment sheet is deliberately
    // NOT called until Pi mainnet payments are enabled for this app. Instead the
    // order is recorded and a payment link is emailed to the customer.
    await new Promise((r) => setTimeout(r, 900));

    const order: OrderSummary = {
      reference: makeOrderReference(),
      placedAt: new Date().toISOString(),
      items: cartItems.map((i) => ({
        id: i.id, name: i.name, variant: i.variant, variantHex: i.variantHex,
        qty: i.qty, priceUsd: i.priceUsd, imageUrl: i.imageUrl,
      })),
      subtotalUsd, shippingUsd, totalUsd, shipping: form, payment,
    };
    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
    clearCart();
    setPlacing(false);
    navigate('/order-confirmed');
  };

  if (cartItems.length === 0) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center">
          <ShoppingBag size={26} className="text-slate-500" />
        </div>
        <h1 className="mt-5 text-xl font-bold text-white">Your cart is empty</h1>
        <p className="mt-2 text-sm text-slate-400">Add a few products before heading to checkout.</p>
        <button
          onClick={() => navigate('/')}
          className="mt-6 px-5 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-colors"
        >
          Continue shopping
        </button>
      </main>
    );
  }

  const inputCls = (k: keyof ShippingDetails) =>
    `w-full px-3.5 py-2.5 rounded-lg bg-slate-900/60 border text-sm text-white placeholder:text-slate-600 outline-none transition-colors focus:border-orange-500 ${
      errors[k] ? 'border-red-500/60' : 'border-slate-600/60'
    }`;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <button
        onClick={() => (step === 2 ? setStep(1) : navigate(-1))}
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors mb-5"
      >
        <ChevronLeft size={16} /> {step === 2 ? 'Back to delivery details' : 'Back'}
      </button>

      <h1 className="text-2xl font-bold text-white">Checkout</h1>

      {/* Step indicator */}
      <div className="flex items-center gap-3 mt-5 mb-8">
        {[['Delivery details', 1], ['Payment & review', 2]].map(([label, n], i) => {
          const num = n as number;
          const active = step === num;
          const done = step > num;
          return (
            <div key={label as string} className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    done ? 'bg-emerald-600 text-white' : active ? 'bg-orange-600 text-white' : 'bg-slate-700 text-slate-400'
                  }`}
                >
                  {done ? <Check size={14} /> : num}
                </span>
                <span className={`text-sm ${active ? 'text-white font-semibold' : 'text-slate-400'}`}>
                  {label as string}
                </span>
              </div>
              {i === 0 && <span className="w-8 sm:w-16 h-px bg-slate-700" />}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-8">
        {/* ── Form ───────────────────────────────────────────── */}
        <div className="space-y-5">
          {step === 1 && (
            <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-5 sm:p-6">
              <div className="flex items-center gap-2 mb-5">
                <MapPin size={17} className="text-orange-400" />
                <h2 className="text-base font-semibold text-white">Delivery details</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs text-slate-400 mb-1.5">Full name *</label>
                  <input
                    className={inputCls('fullName')}
                    value={form.fullName}
                    onChange={(e) => set('fullName', e.target.value)}
                    placeholder="e.g. John Adeyemi Okonkwo"
                  />
                  {errors.fullName && <p className="text-[11px] text-red-400 mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Phone number *</label>
                  <input
                    className={inputCls('phone')}
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    placeholder="+234 800 000 0000"
                    inputMode="tel"
                  />
                  {errors.phone && <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Email address *</label>
                  <input
                    className={inputCls('email')}
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                    placeholder="you@example.com"
                    inputMode="email"
                  />
                  {errors.email && <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs text-slate-400 mb-1.5">Street address *</label>
                  <input
                    className={inputCls('addressLine1')}
                    value={form.addressLine1}
                    onChange={(e) => set('addressLine1', e.target.value)}
                    placeholder="House number and street"
                  />
                  {errors.addressLine1 && <p className="text-[11px] text-red-400 mt-1">{errors.addressLine1}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs text-slate-400 mb-1.5">Apartment, landmark (optional)</label>
                  <input
                    className={inputCls('addressLine2')}
                    value={form.addressLine2 ?? ''}
                    onChange={(e) => set('addressLine2', e.target.value)}
                    placeholder="e.g. Flat 3, opposite the fuel station"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">City / town *</label>
                  <input
                    className={inputCls('city')}
                    value={form.city}
                    onChange={(e) => set('city', e.target.value)}
                    placeholder="Lagos"
                  />
                  {errors.city && <p className="text-[11px] text-red-400 mt-1">{errors.city}</p>}
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">State / region *</label>
                  <select
                    className={inputCls('state')}
                    value={form.state}
                    onChange={(e) => set('state', e.target.value)}
                  >
                    <option value="">Select state</option>
                    {(COUNTRY_STATES[form.country] ?? COUNTRY_STATES.Other).map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.state && <p className="text-[11px] text-red-400 mt-1">{errors.state}</p>}
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Country *</label>
                  <select
                    className={inputCls('country')}
                    value={form.country}
                    onChange={(e) => {
                      set('country', e.target.value);
                      set('state', '');
                    }}
                  >
                    {Object.keys(COUNTRY_STATES).map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Postal code (optional)</label>
                  <input
                    className={inputCls('postalCode')}
                    value={form.postalCode ?? ''}
                    onChange={(e) => set('postalCode', e.target.value)}
                    placeholder="100001"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs text-slate-400 mb-1.5">Delivery notes (optional)</label>
                  <textarea
                    rows={3}
                    className={inputCls('notes')}
                    value={form.notes ?? ''}
                    onChange={(e) => set('notes', e.target.value)}
                    placeholder="Any special instructions for the rider"
                  />
                </div>
              </div>

              <button
                onClick={goStep2}
                className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-colors shadow-lg shadow-orange-600/20"
              >
                Continue to payment <ChevronRight size={16} />
              </button>
            </div>
          )}

          {step === 2 && (
            <>
              {/* Delivery summary */}
              <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin size={17} className="text-orange-400" />
                    <h2 className="text-base font-semibold text-white">Delivering to</h2>
                  </div>
                  <button onClick={() => setStep(1)} className="text-xs text-orange-400 hover:text-orange-300 transition-colors">
                    Edit
                  </button>
                </div>
                <div className="text-sm text-slate-400 space-y-0.5">
                  <p className="text-white font-medium">{form.fullName}</p>
                  <p>{form.addressLine1}{form.addressLine2 ? `, ${form.addressLine2}` : ''}</p>
                  <p>{form.city}, {form.state} {form.postalCode ?? ''}</p>
                  <p>{form.country}</p>
                  <p className="pt-1.5">{form.phone} · {form.email}</p>
                </div>
              </div>

              {/* Payment */}
              <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-5 sm:p-6">
                <h2 className="text-base font-semibold text-white mb-4">Payment method</h2>
                <div className="space-y-3">
                  {PAYMENTS.map(({ key, icon: Icon, label, sub }) => {
                    const active = payment === key;
                    return (
                      <button
                        key={key}
                        onClick={() => setPayment(key)}
                        className={`w-full flex items-center gap-3.5 p-4 rounded-xl border text-left transition-all ${
                          active
                            ? 'border-orange-500/60 bg-orange-500/10'
                            : 'border-slate-600/50 bg-slate-900/40 hover:border-slate-500'
                        }`}
                      >
                        <span className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${active ? 'bg-orange-500/20 text-orange-400' : 'bg-slate-700/50 text-slate-400'}`}>
                          <Icon size={18} />
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm font-medium text-white">{label}</span>
                          <span className="block text-[11px] text-slate-400 mt-0.5">{sub}</span>
                        </span>
                        <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${active ? 'border-orange-500' : 'border-slate-600'}`}>
                          {active && <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                No money or Pi leaves your wallet when you place the order — we send you a payment link first and only ship once it's settled.
              </p>

              <button
                onClick={placeOrder}
                disabled={placing}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 disabled:opacity-60 text-white font-semibold text-sm transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2"
              >
                {placing ? (
                  <><Loader2 size={17} className="animate-spin" /> Placing your order…</>
                ) : (
                  <><Package size={17} /> Place order · {formatPi(toPi(totalUsd, 'USD', rates))}</>
                )}
              </button>
            </>
          )}
        </div>

        {/* ── Order summary ───────────────────────────────────── */}
        <aside className="lg:sticky lg:top-24 h-fit rounded-2xl border border-slate-700/50 bg-slate-800/30 overflow-hidden">
          <div className="p-5 border-b border-slate-700/50">
            <h2 className="text-base font-semibold text-white">Order summary</h2>
            <p className="text-xs text-slate-400 mt-1">{cartItems.length} item{cartItems.length === 1 ? '' : 's'}</p>
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-slate-700/40">
            {cartItems.map((item) => (
              <div key={item.lineKey} className="flex gap-3 p-3.5">
                <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-slate-900/50 shrink-0">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  <span className="absolute bottom-0 right-0 bg-slate-900/90 text-[10px] text-white px-1.5 rounded-tl">
                    ×{item.qty}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-white leading-snug line-clamp-2">{item.name}</p>
                  {item.variant && (
                    <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1.5">
                      <span
                        className="inline-block w-2.5 h-2.5 rounded-full ring-1 ring-slate-600"
                        style={{ background: item.variantHex ?? '#333' }}
                      />
                      {item.variant}
                    </p>
                  )}
                  <p className="text-[11px] text-slate-400 mt-1">
                    {formatPi(toPi(item.priceUsd, 'USD', rates))} each
                  </p>
                </div>
                <p className="text-xs font-semibold text-white shrink-0">
                  {formatPi(toPi(item.priceUsd * item.qty, 'USD', rates))}
                </p>
              </div>
            ))}
          </div>

          <div className="p-5 space-y-2.5 border-t border-slate-700/50">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Subtotal</span>
              <span className="text-white">{formatPi(toPi(subtotalUsd, 'USD', rates))}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Delivery</span>
              <span className={shippingUsd === 0 ? 'text-emerald-400' : 'text-white'}>
                {shippingUsd === 0 ? 'Free' : formatPi(toPi(shippingUsd, 'USD', rates))}
              </span>
            </div>
            {shippingUsd > 0 && (
              <p className="text-[11px] text-slate-500">
                Free delivery on orders above $500.
              </p>
            )}
            <div className="flex justify-between items-baseline pt-2.5 border-t border-slate-700/50">
              <span className="text-sm font-semibold text-white">Total</span>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent">
                {formatPi(toPi(totalUsd, 'USD', rates))}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 text-right">{formatSecondaryPrice(totalUsd, currency, rates)}</p>
            <div className="pt-2 flex items-center gap-2 text-[11px] text-slate-500">
              <Wallet size={13} /> {PAYMENT_LABELS[payment]}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
