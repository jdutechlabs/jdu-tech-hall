// src/hooks/useCountry.tsx
// Global country/currency selection state with localStorage persistence

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { countries, type Country } from '../data/countries';
import { refreshRates } from '../lib/converter';

interface CountryContextValue {
  selectedCountry: Country;
  setSelectedCountry: (country: Country) => void;
  currency: string;
  rates: Record<string, number>;
}

const STORAGE_KEY = 'jdu-country-code';

const CountryContext = createContext<CountryContextValue | null>(null);

export function CountryProvider({ children }: { children: ReactNode }) {
  const [selectedCountry, setSelectedCountryState] = useState<Country>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    return countries.find((c) => c.code === saved) ?? countries[0];
  });

  const [rates, setRates] = useState<Record<string, number>>({});

  useEffect(() => {
    refreshRates().then(setRates);
  }, []);

  const setSelectedCountry = useCallback((country: Country) => {
    setSelectedCountryState(country);
    localStorage.setItem(STORAGE_KEY, country.code);
    refreshRates().then(setRates);
  }, []);

  return (
    <CountryContext.Provider value={{ selectedCountry, setSelectedCountry, currency: selectedCountry.currency, rates }}>
      {children}
    </CountryContext.Provider>
  );
}

export function useCountry() {
  const ctx = useContext(CountryContext);
  if (!ctx) throw new Error('useCountry must be used within CountryProvider');
  return ctx;
}