// src/data/order.ts
// Order / checkout types shared between the cart drawer, checkout page and receipt.

export interface ShippingDetails {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  country: string;
  postalCode?: string;
  notes?: string;
}

export type PaymentMethod = 'pi' | 'card' | 'transfer';

export interface OrderSummary {
  reference: string;
  placedAt: string;
  items: {
    id: string;
    name: string;
    variant?: string;
    variantHex?: string;
    qty: number;
    priceUsd: number;
    imageUrl?: string;
  }[];
  subtotalUsd: number;
  shippingUsd: number;
  totalUsd: number;
  shipping: ShippingDetails;
  payment: PaymentMethod;
}

export const SHIPPING_FLAT_USD = 12;

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  pi: 'Pi (GCV locked)',
  card: 'Debit / Credit card',
  transfer: 'Bank transfer',
};

export const COUNTRY_STATES: Record<string, string[]> = {
  Nigeria: ['Lagos', 'Abuja', 'Port Harcourt', 'Kano', 'Ibadan', 'Benin City', 'Kaduna', 'Enugu', 'Abeokuta', 'Onitsha', 'Jos', 'Ilorin', 'Warri'],
  Ghana: ['Accra', 'Kumasi', 'Takoradi', 'Tamale', 'Cape Coast'],
  Kenya: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret'],
  'South Africa': ['Lagos', 'Johannesburg', 'Cape Town', 'Durban', 'Pretoria', 'Port Elizabeth'],
  Uganda: ['Kampala', 'Gulu', 'Mbarara', 'Jinja'],
  Tanzania: ['Dar es Salaam', 'Arusha', 'Mwanza', 'Dodoma'],
  'United States': ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'Seattle'],
  'United Kingdom': ['London', 'Manchester', 'Birmingham', 'Liverpool', 'Leeds', 'Glasgow'],
  Canada: ['Toronto', 'Vancouver', 'Montreal', 'Calgary', 'Ottawa'],
  Germany: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt', 'Cologne'],
  France: ['Paris', 'Marseille', 'Lyon', 'Toulouse', 'Nice'],
  UAE: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Al Ain'],
  'Saudi Arabia': ['Riyadh', 'Jeddah', 'Dammam', 'Mecca'],
  India: ['Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Chennai'],
  China: ['Beijing', 'Shanghai', 'Shenzhen', 'Guangzhou', 'Chengdu'],
  'United Arab Emirates': ['Dubai', 'Abu Dhabi', 'Sharjah'],
  Other: ['Other'],
};

export const COUNTRIES_LIST: Record<string, string[]> = {
  Nigeria: ['NGN', '₦'],
  Ghana: ['GHS', '₵'],
  Kenya: ['KES', 'KSh'],
  'South Africa': ['ZAR', 'R'],
  Uganda: ['UGX', 'USh'],
  Tanzania: ['TZS', 'TSh'],
  'United States': ['USD', '$'],
  'United Kingdom': ['GBP', '£'],
  Canada: ['CAD', 'C$'],
  Germany: ['EUR', '€'],
  France: ['EUR', '€'],
  UAE: ['AED', 'د.إ'],
  'Saudi Arabia': ['SAR', '﷼'],
  India: ['INR', '₹'],
  China: ['CNY', '¥'],
  'United Arab Emirates': ['AED', 'د.إ'],
  Other: ['USD', '$'],
};

/** Generates a human-friendly order reference like JDU-8F3K2Q */
export function makeOrderReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return `JDU-${out}`;
}

export const ORDER_STORAGE_KEY = 'jdu-last-order';
