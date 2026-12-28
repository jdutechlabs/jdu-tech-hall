// src/lib/converter.ts
// Multi-currency converter with GCV Pi support + formatting helpers

import { PI_GCV_USD, DEFAULT_FX_RATES } from './pricing';

let cachedRates: Record<string, number> | null = null;

/**
 * Fetch live USD-based rates, falling back to hardcoded defaults.
 */
export async function fetchRates(): Promise<Record<string, number>> {
  if (cachedRates) return cachedRates;
  try {
    const response = await fetch('https://open.er-api.com/v6/latest/USD');
    if (!response.ok) throw new Error('Failed to fetch rates');
    const data = await response.json();
    const usdRates: Record<string, number> = { ...DEFAULT_FX_RATES };
    for (const key of Object.keys(DEFAULT_FX_RATES)) {
      if (key !== 'USD' && data.rates[key] != null) {
        usdRates[key] = data.rates[key] as number;
      }
    }
    cachedRates = usdRates;
    return usdRates;
  } catch {
    cachedRates = { ...DEFAULT_FX_RATES };
    return cachedRates;
  }
}

/** Force-refresh cached rates (e.g. after country change). */
export async function refreshRates(): Promise<Record<string, number>> {
  cachedRates = null;
  return fetchRates();
}

// ── Core math (pure, synchronous) ──────────────────────────────

export function ngnToUsd(ngn: number, rate: number): number {
  return ngn / rate;
}

export function usdToPi(usd: number): number {
  return usd / PI_GCV_USD;
}

export function piToUsd(pi: number): number {
  return pi * PI_GCV_USD;
}

export function piToNgn(pi: number, rate: number): number {
  return pi * PI_GCV_USD * rate;
}

export function usdToNgn(usd: number, rate: number): number {
  return usd * rate;
}

/** Convert any supported currency to Pi via USD bridge. */
export function toPi(amount: number, fromCurrency: string, rates: Record<string, number>): number {
  if (fromCurrency === 'Pi') return amount;
  const usdEquivalent = amount / (rates[fromCurrency] ?? 1);
  return usdToPi(usdEquivalent);
}

/** Convert Pi to any supported fiat currency. */
export function fromPi(piAmount: number, toCurrency: string, rates: Record<string, number>): number {
  if (toCurrency === 'Pi') return piAmount;
  const usdValue = piToUsd(piAmount);
  return usdValue * (rates[toCurrency] ?? 1);
}

// ── Formatting helpers ──────────────────────────────────────────

/**
 * Format a Pi amount with smart precision.
 * Never collapses non-zero amounts to π0.00 — shows up to 6 fractional digits when < 0.01 π.
 */
export function formatPi(piAmount: number): string {
  if (piAmount === 0) return 'π0';
  if (Math.abs(piAmount) >= 0.01) {
    return `π${piAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  // Small values: show enough decimals to be meaningful (up to 6)
  const decimals = Math.min(6, Math.max(2, -Math.floor(Math.log10(Math.abs(piAmount))) + 1));
  return `π${piAmount.toFixed(decimals)}`;
}

const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$',
  NGN: '₦',
  EUR: '€',
  GBP: '£',
  KES: 'KSh',
  GHS: 'GH₵',
  ZAR: 'R',
};

/**
 * Format a fiat amount with its currency symbol.
 */
export function formatCurrency(amount: number, currency: string): string {
  if (currency === 'Pi') return formatPi(amount);
  const symbol = CURRENCY_SYMBOLS[currency] ?? '';
  const formatted = amount.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  return `${symbol}${formatted}`;
}

/**
 * Get the secondary display line for a product: local currency + USD equivalent.
 */
export function formatSecondaryPrice(priceUsd: number, localCurrency: string, rates: Record<string, number>): string {
  if (localCurrency === 'USD') return `~$${priceUsd.toLocaleString()}`;
  const localAmount = priceUsd * (rates[localCurrency] ?? 1);
  return `${formatCurrency(localAmount, localCurrency)} · ~$${priceUsd.toLocaleString()}`;
}