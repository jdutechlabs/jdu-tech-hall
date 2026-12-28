// src/lib/pricing.ts
// Pricing constants for GCV (1 Pi = $314,159 USD)

export const PI_GCV_USD = 314159;

// Default FX fallback rates (approximate as of late 2026)
export const DEFAULT_FX_RATES: Record<string, number> = {
  USD: 1,
  NGN: 1400,
  EUR: 0.92,
  GBP: 0.79,
  KES: 129,
  GHS: 15.5,
  ZAR: 18.2,
};