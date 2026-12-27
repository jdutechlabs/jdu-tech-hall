import { PI_GCV_USD } from './pricing';

const fallbackRates: Record<string, number> = {
  USD: 1,
  NGN: 1500,
  EUR: 0.92,
  Pi: 1 / PI_GCV_USD,
};

let cachedRates: Record<string, number> | null = null;

export async function fetchRates(): Promise<Record<string, number>> {
  if (cachedRates) return cachedRates;
  try {
    const response = await fetch('https://open.er-api.com/v6/latest/USD');
    if (!response.ok) throw new Error('Failed to fetch rates');
    const data = await response.json();
    const usdRates: Record<string, number> = {
      USD: 1,
      NGN: data.rates.NGN as number,
      EUR: data.rates.EUR as number,
      Pi: 1 / PI_GCV_USD,
    };
    cachedRates = usdRates;
    return usdRates;
  } catch (error) {
    console.warn('Using fallback rates due to fetch error:', error);
    cachedRates = fallbackRates;
    return fallbackRates;
  }
}

export async function getRate(from: string, to: string): Promise<number> {
  const rates = await fetchRates();
  const fromRate = rates[from];
  const toRate = rates[to];
  if (!fromRate || !toRate) {
    throw new Error(`Unsupported currency: ${from} or ${to}`);
  }
  return toRate / fromRate;
}

export async function convert(value: number, from: string, to: string): Promise<number> {
  const rate = await getRate(from, to);
  return value * rate;
}
