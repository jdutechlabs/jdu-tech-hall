// src/data/products.ts
// 12 realistic tech products with Unsplash image URLs

export interface Product {
  id: string;
  name: string;
  description: string;
  priceUsd: number; // price in USD
  pricePi?: number; // computed Pi price (USD / PI_GCV_USD)
  imageUrl: string;
}

export const products: Product[] = [
  {
    id: 'iphone-15-pro-max',
    name: 'iPhone 15 Pro Max',
    description: 'The flagship iPhone with advanced camera system and powerful performance.',
    priceUsd: 1199,
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'macbook-air-m3',
    name: 'MacBook Air M3',
    description: 'Thin and light laptop with Apple M3 chip, great for productivity and creativity.',
    priceUsd: 1099,
    imageUrl: 'https://images.unsplash.com/photo-1580910051074-525da91c5b6b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'playstation-5',
    name: 'PlayStation 5',
    description: 'Next-gen gaming console with ultra-fast SSD and immersive experiences.',
    priceUsd: 499,
    imageUrl: 'https://images.unsplash.com/photo-1550954535-5145db8c5c5b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sony-wh-1000xm5',
    name: 'Sony WH-1000XM5',
    description: 'Premium noise-cancelling wireless headphones for immersive sound.',
    priceUsd: 399,
    imageUrl: 'https://images.unsplash.com/photo-1523306049552-85fbd6ac6bc2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'samsung-65-4k-tv',
    name: 'Samsung 65" 4K Smart TV',
    description: 'Large 4K Smart TV with vibrant colors and built-in streaming.',
    priceUsd: 1199,
    imageUrl: 'https://images.unsplash.com/photo-1504302524095-9b5e5d4c9c3e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'starlink-standard-kit',
    name: 'Starlink Standard Kit',
    description: 'Satellite internet solution for high-speed connectivity in remote areas.',
    priceUsd: 599,
    imageUrl: 'https://images.unsplash.com/photo-1509395173055-a5bc6c5e0a4e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ecflow-delta-2',
    name: 'EcoFlow DELTA 2 Power Station',
    description: 'Portable power station for off-grid energy needs.',
    priceUsd: 1199,
    imageUrl: 'https://images.unsplash.com/photo-1543770512-4b9e5c5a2b3c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'dji-mini-4-pro',
    name: 'DJI Mini 4 Pro Drone',
    description: 'Compact drone with advanced camera and flight capabilities.',
    priceUsd: 799,
    imageUrl: 'https://images.unsplash.com/photo-1560393559-5d5e5c5c5c5c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ipad-air-m2',
    name: 'iPad Air M2',
    description: 'Versatile tablet with powerful performance and stunning display.',
    priceUsd: 599,
    imageUrl: 'https://images.unsplash.com/photo-1518770660623-0c9b5e5c5c5c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'apple-watch-ultra-2',
    name: 'Apple Watch Ultra 2',
    description: 'Rugged smartwatch with advanced health and navigation features.',
    priceUsd: 799,
    imageUrl: 'https://images.unsplash.com/photo-1516574187847-8c1c8d5e5b3c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'samsung-odyssey-gaming-monitor',
    name: 'Samsung Odyssey Gaming Monitor',
    description: 'High-refresh-rate curved monitor for immersive gaming.',
    priceUsd: 1199,
    imageUrl: 'https://images.unsplash.com/photo-1542745525-8c5b5c5c5c5c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'keychron-mechanical-keyboard',
    name: 'Keychron Mechanical Keyboard',
    description: 'Compact mechanical keyboard with customizable switches.',
    priceUsd: 159,
    imageUrl: 'https://images.unsplash.com/photo-1582719478250-5c0b1c4c6e5e?auto=format&fit=crop&w=800&q=80',
  },
];