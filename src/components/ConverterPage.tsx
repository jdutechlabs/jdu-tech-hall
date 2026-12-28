// src/components/ConverterPage.tsx
// Dedicated converter view/page with full calculator controls + GCV presets

import { useState } from 'react';
import { useCountry } from '../hooks/useCountry';
import { countries } from '../data/countries';
import { formatPi, formatCurrency, toPi, fromPi } from '../lib/converter';
import { PI_GCV_USD } from '../lib/pricing';
import { ArrowRightLeft } from 'lucide-react';

const SUPPORTED_CURRENCIES = ['USD', 'NGN', 'EUR', 'GBP', 'KES', 'GHS', 'ZAR'];

const PRESETS = [
  { label: '₦200,000 Infinix phone', amount: 200000, currency: 'NGN' },
  { label: '$1,199 iPhone 15 Pro Max', amount: 1199, currency: 'USD' },
  { label: '$1,499 Dell XPS 15', amount: 1499, currency: 'USD' },
  { label: '₦500,000 PS5 Slim', amount: 500000, currency: 'NGN' },
];

export default function ConverterPage() {
  const { selectedCountry, setSelectedCountry, rates } = useCountry();
  const [amount, setAmount] = useState<number>(1000);
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>(selectedCountry.currency);

  // Convert through Pi bridge
  const piValue = toPi(amount, fromCurrency, rates);
  const resultValue = fromPi(piValue, toCurrency, rates);

  const swap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-2xl font-bold text-white mb-2">Currency Converter</h2>
      <p className="text-sm text-slate-400 mb-6">
        Live multi-currency conversion anchored to Pi GCV (1 π = ${PI_GCV_USD.toLocaleString()} USD).
      </p>

      {/* Region selector */}
      <div className="mb-6 bg-slate-800/40 backdrop-blur-md border border-slate-600/40 rounded-xl p-4">
        <label className="block text-xs text-slate-400 mb-2">Your region</label>
        <select
          value={selectedCountry.code}
          onChange={(e) => {
            const c = countries.find((ct) => ct.code === e.target.value);
            if (c) {
              setSelectedCountry(c);
              setToCurrency(c.currency);
            }
          }}
          className="w-full px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-600/50 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50"
        >
          {countries.map((c) => (
            <option key={c.code} value={c.code}>{c.name} ({c.currency})</option>
          ))}
        </select>
      </div>

      {/* Calculator */}
      <div className="bg-slate-800/40 backdrop-blur-md border border-slate-600/40 rounded-xl p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-end">
          <div>
            <label className="block text-xs text-slate-400 mb-1">From</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-600/50 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50"
            />
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="mt-2 w-full px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-600/50 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50"
            >
              {SUPPORTED_CURRENCIES.map((c) => (<option key={c} value={c}>{c}</option>))}
            </select>
          </div>

          <button
            onClick={swap}
            className="md:mb-8 p-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-cyan-400 transition-colors self-center"
            aria-label="Swap currencies"
          >
            <ArrowRightLeft size={18} />
          </button>

          <div>
            <label className="block text-xs text-slate-400 mb-1">To</label>
            <div className="w-full px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-600/50 text-white text-sm truncate">
              {formatCurrency(resultValue, toCurrency)}
            </div>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="mt-2 w-full px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-600/50 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50"
            >
              {SUPPORTED_CURRENCIES.map((c) => (<option key={c} value={c}>{c}</option>))}
            </select>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-700/50">
          <p className="text-xs text-slate-400 mb-1">Equivalent in Pi (GCV)</p>
          <p className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent">
            {formatPi(piValue)}
          </p>
        </div>
      </div>

      {/* Quick presets */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-slate-300 mb-3">Quick GCV reference presets</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PRESETS.map((preset, i) => {
            const presetPi = toPi(preset.amount, preset.currency, rates);
            return (
              <button
                key={i}
                onClick={() => { setAmount(preset.amount); setFromCurrency(preset.currency); }}
                className="text-left p-3 rounded-lg bg-slate-800/40 hover:bg-slate-800/60 border border-slate-600/40 hover:border-orange-500/40 transition-all"
              >
                <p className="text-xs text-slate-400">{preset.label}</p>
                <p className="text-sm font-semibold text-orange-400 mt-1">{formatPi(presetPi)}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}