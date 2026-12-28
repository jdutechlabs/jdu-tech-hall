// src/components/CountryPrismGate.tsx
// First-visit 3D glass prism country gate + forced IP geolocation check

import { useState, useEffect } from 'react';
import { countries, type Country } from '../data/countries';
import { useCountry } from '../hooks/useCountry';
import { useToast } from '../hooks/useToast';

const STORAGE_KEY = 'jdu-country-gate-done';

async function detectIpCountry(): Promise<{ code: string; currency: string } | null> {
  const endpoints = [
    async () => {
      const r = await fetch('https://ipwho.is/?fields=country_code,currency');
      if (!r.ok) throw new Error();
      const d = await r.json();
      return { code: String(d.country_code ?? '').toUpperCase(), currency: String(d.currency?.code ?? '') };
    },
    async () => {
      const r = await fetch('https://ipapi.co/json/');
      if (!r.ok) throw new Error();
      const d = await r.json();
      return { code: String(d.country_code ?? '').toUpperCase(), currency: String(d.currency_name ?? '') };
    },
  ];
  for (const fn of endpoints) {
    try {
      const result = await fn();
      if (result.code && result.code.length === 2) return result;
    } catch { /* try next */ }
  }
  return null;
}

export default function CountryPrismGate({ onDone }: { onDone: () => void }) {
  const { selectedCountry, setSelectedCountry } = useCountry();
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [welcomePhase, setWelcomePhase] = useState(false);
  const [checking, setChecking] = useState(false);

  // Skip if already completed
  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) {
      onDone();
    }
  }, [onDone]);

  const filteredCountries = countries.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.code.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleFinish = async (country: Country) => {
    setChecking(true);
    const ipData = await detectIpCountry();
    setChecking(false);

    if (ipData && ipData.code !== country.code) {
      // IP disagrees — reconcile to detected country
      const matchedCountry = countries.find((c) => c.code === ipData.code);
      if (matchedCountry) {
        setSelectedCountry(matchedCountry);
        showToast(`Your IP shows you're in ${matchedCountry.name}. We've updated your region automatically.`, 'info', 5000);
      } else {
        setSelectedCountry(country);
        showToast(`We couldn't match your IP-detected country (${ipData.code}), so we kept your selection: ${country.name}.`, 'warning', 5000);
      }
    } else {
      setSelectedCountry(country);
    }

    localStorage.setItem(STORAGE_KEY, 'true');
    setWelcomePhase(true);
    setTimeout(onDone, 3500);
  };

  if (welcomePhase) {
    return (
      <div className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-950">
        <div className="text-center animate-prism-welcome">
          <div className="w-32 h-32 mx-auto mb-6 relative">
            {/* 3D Prism animation */}
            <div className="absolute inset-0 border-2 border-orange-400/60 rotate-45 scale-75 backdrop-blur-sm bg-gradient-to-br from-indigo-500/20 via-cyan-400/20 to-orange-400/20 rounded-lg animate-spin-slow" />
            <div className="absolute inset-0 border border-cyan-400/40 rotate-12 scale-90 backdrop-blur-sm bg-gradient-to-tr from-orange-500/10 via-purple-500/10 to-cyan-400/10 rounded-xl animate-pulse" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Welcome to JDU Tech Hall</h2>
          <p className="text-slate-400">Preparing your storefront...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-950/95 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-md">
        {/* Animated prism decoration behind card */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-40 h-40 pointer-events-none">
          <div className="absolute inset-0 border-2 border-orange-400/30 rotate-45 backdrop-blur-sm bg-gradient-to-br from-indigo-500/10 via-cyan-400/10 to-orange-400/10 rounded-xl animate-float" />
          <div className="absolute inset-2 border border-cyan-400/20 rotate-12 backdrop-blur-sm bg-gradient-to-tr from-orange-500/5 via-purple-500/5 to-cyan-400/5 rounded-xl animate-float-delayed" />
        </div>

        {/* Glass card */}
        <div className="relative bg-slate-800/60 backdrop-blur-xl border border-slate-600/40 rounded-2xl shadow-2xl p-6 space-y-4">
          <h2 className="text-xl font-bold text-white leading-snug">
            Hey there fellow Pi user — please before we move on, select your country of residence
          </h2>

          <input
            type="text"
            placeholder="Type country to search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-slate-700/50 border border-slate-600/50 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 text-sm"
          />

          <div className="max-h-60 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
            {filteredCountries.map((country) => (
              <button
                key={country.code}
                onClick={() => handleFinish(country)}
                disabled={checking}
                className={`w-full text-left px-4 py-2.5 rounded-lg transition-all text-sm flex items-center justify-between group ${
                  selectedCountry.code === country.code
                    ? 'bg-orange-600/30 border border-orange-500/50 text-orange-100'
                    : 'hover:bg-slate-700/50 text-slate-200 border border-transparent'
                }`}
              >
                <span>{country.name}</span>
                <span className="text-xs opacity-50">{country.currency}</span>
              </button>
            ))}
            {filteredCountries.length === 0 && (
              <p className="text-slate-400 text-sm text-center py-4">No countries found.</p>
            )}
          </div>

          {checking && (
            <p className="text-xs text-cyan-400 animate-pulse text-center">Verifying your location via IP...</p>
          )}
        </div>
      </div>
    </div>
  );
}