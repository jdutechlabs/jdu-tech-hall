// src/lib/converter.ts
// Live multi-currency converter supporting USD, NGN, Pi, EUR

import { PI_GCV_USD } from './pricing';

// Hardcoded fallback rates (approximate as of 2026)
const fallbackRates = {
  USD: { USD: 1, NGN: 1500, EUR: 0.92, Pi: 1 / PI_GCV_USD },
  NGN: { USD: 1 / 1500, NGN: 1, EUR: 0.92 / 1500, Pi: (1 / PI_GCV_USD) / 1500 },
  Pi: {
    USD: 1 / PI_GCV_USD,
    NGN: (1 / PI_GCV_USD) * 1500,
    EUR: (1 / PI_GCV_USD) * 0.92,
    Pi: 1,
  },
  EUR: {
    USD: 1 / 0.92,
    NGN: (1 / 0.92) * 1500,
    Pi: 0.92 * (1 / PI_GCV_USD),
    EUR: 1,
  },
};

let cachedRates: Record<string, Record<string, number>> | null = null;

/**
 * Fetch the latest USD rates from the external API and cache them.
 * Returns a promise that resolves to the rates object.
 */
export async function fetchRates(): Promise<Record<string, number>> {
  if (cachedRates) return cachedRates;

  try {
    const response = await fetch('https://open.er-api.com/v6/latest/USD');
    if (!response.ok) throw new Error('Failed to fetch rates');
    const data = await response.json();

    // Extract rates for NGN and EUR (and any other needed)
    const usdRates: Record<string, number> = {};
    // USD to NGN
    usdRates.NGN = data.rates.NGN;
    // USD to EUR
    usdRates.EUR = data.rates.EUR;

    // Pi rates derived from USD rates
    usdRates.Pi = 1 / PI_GCV_USD; // 1 Pi = USD / PI_GCV_USD
    // Pi to NGN
    usdRates.Pi_NGN = usdRates.NGN * usdRates.Pi;
    // Pi to EUR
    usdRates.Pi_EUR = usdRates.EUR * usdRates.Pi;

    cachedRates = usdRates;
    return usdRates;
  } catch (error) {
    console.warn('Using fallback rates due to fetch error:', error);
    cachedRates = fallbackRates;
    return fallbackRates;
  }
}

/**
 * Get conversion rate from `from` currency to `to` currency.
 * Supported currencies: 'USD', 'NGN', 'Pi', 'EUR'.
 */
export async function getRate(from: string, to: string): Promise<number> {
  const rates = await fetchRates();
  // Ensure we have the from->usd rate and to->usd rate
  const fromUsd = rates[from];
  const toUsd = rates[to];
  if (!fromUsd || !toUsd) {
    throw new Error(`Unsupported currency: ${from} or ${to}`);
  }
  return toUsd / fromUsd;
}

/**
 * Convert a value from `from` currency to `to` currency.
 */
export async function convert(value: number, from: string, to: string): Promise<number> {
  const rate = await getRate(from, to);
  return value * rate;
}