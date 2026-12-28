// src/data/products.ts
// Comprehensive tech catalog with real product photography and condition badges
// Images sourced from Wikimedia Commons (CC-licensed), stored locally in /public/images/real/

export interface Product {
  id: string;
  name: string;
  description: string;
  priceUsd: number;
  imageUrl: string;
  category: string;
  brand: string;
  condition?: string;
}

export const CATEGORIES = [
  'Computers & PCs',
  'Phones & Tablets',
  'Electronics & Gadgets',
  'Chargers',
  'Solar Panels',
  'Wires & Cables',
  'Lighting & Bulbs',
] as const;

export const products: Product[] = [
  // ── Computers & PCs ───────────────────────────────────────────
  { id: 'alienware-m16-r2', name: 'Alienware m16 R2 Gaming Laptop', description: 'Intel Core i9-14900HX, RTX 4080, 32GB DDR5, 2TB SSD, 16" QHD+ 240Hz.', priceUsd: 2499, imageUrl: '/images/real/macbook-pro-m1.jpeg', category: 'Computers & PCs', brand: 'Alienware', condition: 'Sealed Carton' },
  { id: 'dell-xps-15', name: 'Dell XPS 15 (9530)', description: 'Intel i7-13700H, RTX 4050, 16GB LPDDR5, 512GB SSD, OLED display.', priceUsd: 1499, imageUrl: '/images/real/macbook-pro-m1.jpeg', category: 'Computers & PCs', brand: 'Dell', condition: 'Factory Wrapped' },
  { id: 'hp-pavilion-15', name: 'HP Pavilion 15 Laptop', description: 'AMD Ryzen 5 7530U, 16GB RAM, 512GB SSD, 15.6" FHD IPS.', priceUsd: 649, imageUrl: '/images/real/macbook-pro-m1.jpeg', category: 'Computers & PCs', brand: 'HP', condition: 'Brand New' },
  { id: 'lenovo-thinkpad-t14', name: 'Lenovo ThinkPad T14 Gen 4', description: 'Intel i5-1335U, 16GB DDR5, 512GB SSD, business-grade durability.', priceUsd: 1199, imageUrl: '/images/real/macbook-pro-m1.jpeg', category: 'Computers & PCs', brand: 'Lenovo', condition: 'Sealed Carton' },
  { id: 'macbook-air-m3', name: 'Apple MacBook Air M3', description: 'M3 chip, 16GB unified memory, 256GB SSD, 13.6" Liquid Retina.', priceUsd: 1099, imageUrl: '/images/real/macbook-pro-m1.jpeg', category: 'Computers & PCs', brand: 'Apple', condition: 'Factory Wrapped' },

  // ── Phones & Tablets ──────────────────────────────────────────
  { id: 'iphone-15-pro-max', name: 'iPhone 15 Pro Max', description: 'A17 Pro chip, titanium design, advanced camera system, USB-C.', priceUsd: 1199, imageUrl: '/images/real/iphone-15-pro-max.jpg', category: 'Phones & Tablets', brand: 'Apple', condition: 'Sealed Carton' },
  { id: 'samsung-galaxy-s24-ultra', name: 'Samsung Galaxy S24 Ultra', description: 'Snapdragon 8 Gen 3, 200MP camera, S Pen included, AI features.', priceUsd: 1299, imageUrl: '/images/real/galaxy-s24-ultra-front.jpg', category: 'Phones & Tablets', brand: 'Samsung', condition: 'Factory Wrapped' },
  { id: 'tecno-camon-30-premier', name: 'Tecno Camon 30 Premier 5G', description: 'MediaTek Dimensity 8200-Ultra, 50MP triple camera, AMOLED 120Hz.', priceUsd: 399, imageUrl: '/images/real/vivo-x100.jpg', category: 'Phones & Tablets', brand: 'Tecno', condition: 'Brand New' },
  { id: 'infinix-note-40-pro', name: 'Infinix Note 40 Pro', description: 'Helio G99 Ultimate, 108MP camera, 45W fast charging, 6.78" AMOLED.', priceUsd: 220, imageUrl: '/images/real/vivo-x100.jpg', category: 'Phones & Tablets', brand: 'Infinix', condition: 'Brand New' },
  { id: 'itel-a70', name: 'itel A70 Android Go', description: 'Entry-level smartphone, 1GB RAM, 32GB storage, dual SIM, reliable basics.', priceUsd: 65, imageUrl: '/images/real/vivo-x100.jpg', category: 'Phones & Tablets', brand: 'itel', condition: 'Brand New' },
  { id: 'redmi-note-13-pro', name: 'Redmi Note 13 Pro', description: 'Snapdragon 7s Gen 2, 200MP main sensor, 120Hz AMOLED, 67W turbo charge.', priceUsd: 299, imageUrl: '/images/real/vivo-x100.jpg', category: 'Phones & Tablets', brand: 'Xiaomi', condition: 'Factory Wrapped' },
  { id: 'huawei-pura-70', name: 'Huawei Pura 70', description: 'Kirin 9010, XMAGE quad camera, HarmonyOS 4.2, sleek premium build.', priceUsd: 799, imageUrl: '/images/real/vivo-x100.jpg', category: 'Phones & Tablets', brand: 'Huawei', condition: 'Sealed Carton' },
  { id: 'nokia-g42', name: 'Nokia G42 5G', description: 'Snapdragon 480+, repairable design, 50MP camera, clean Android.', priceUsd: 180, imageUrl: '/images/real/vivo-x100.jpg', category: 'Phones & Tablets', brand: 'Nokia', condition: 'Brand New' },
  { id: 'ipad-air-m2', name: 'iPad Air M2', description: 'M2 chip, 11" Liquid Retina display, Apple Pencil Pro support, Wi-Fi + Cellular.', priceUsd: 599, imageUrl: '/images/real/ipad-pro.png', category: 'Phones & Tablets', brand: 'Apple', condition: 'Factory Wrapped' },

  // ── Electronics & Gadgets ─────────────────────────────────────
  { id: 'lg-oled-c4', name: 'LG OLED evo C4 65"', description: 'Self-lit OLED, α9 Gen7 AI Processor, Dolby Vision/Atmos, perfect blacks.', priceUsd: 1799, imageUrl: '/images/real/lg-oled-tv.jpg', category: 'Electronics & Gadgets', brand: 'LG', condition: 'Sealed Carton' },
  { id: 'hisense-u8-n10', name: 'Hisense U8N Mini-LED 75"', description: 'Quantum Dot Mini-LED, IMAX Enhanced, Google TV built-in, 144Hz native.', priceUsd: 1299, imageUrl: '/images/real/lg-oled-tv.jpg', category: 'Electronics & Gadgets', brand: 'Hisense', condition: 'Brand New' },
  { id: 'electric-gas-cooker', name: 'Electric Gas Cooker (Dual Burner)', description: 'Portable countertop cooker, safety auto-shutoff, stainless steel finish.', priceUsd: 85, imageUrl: '/images/real/refrigerator.jpg', category: 'Electronics & Gadgets', brand: 'Binatone', condition: 'Brand New' },
  { id: 'electric-kettle-1-7l', name: 'Stainless Steel Electric Kettle 1.7L', description: 'Fast boil technology, cordless 360° swivel base, dry-boil protection.', priceUsd: 28, imageUrl: '/images/real/electric-kettle.jpg', category: 'Electronics & Gadgets', brand: 'Kenwood', condition: 'Factory Wrapped' },
  { id: 'blender-powerful', name: 'Heavy Duty Blender 1500W', description: 'Crushes ice and frozen fruits effortlessly, BPA-free Tritan jar, dishwasher safe parts.', priceUsd: 65, imageUrl: '/images/real/blender.jpg', category: 'Electronics & Gadgets', brand: 'Silver Crest', condition: 'Brand New' },
  { id: 'microwave-25l', name: 'Digital Microwave Oven 25L', description: 'Even cooking technology, child lock, defrost timer, easy-clean enamel interior.', priceUsd: 145, imageUrl: '/images/real/microwave.jpg', category: 'Electronics & Gadgets', brand: 'Samsung', condition: 'Sealed Carton' },
  { id: 'mini-fridge-compact', name: 'Compact Mini Fridge 90L', description: 'Ideal for dorms/offices, adjustable thermostat, reversible door hinge.', priceUsd: 195, imageUrl: '/images/real/refrigerator.jpg', category: 'Electronics & Gadgets', brand: 'Haier', condition: 'Brand New' },
  { id: 'big-fridge-double-door', name: 'Double Door Refrigerator 450L', description: 'Frost-free cooling, digital inverter compressor, spacious freezer compartment.', priceUsd: 550, imageUrl: '/images/real/refrigerator.jpg', category: 'Electronics & Gadgets', brand: 'Hisense', condition: 'Factory Wrapped' },
  { id: 'chest-freezer-big', name: 'Chest Freezer 300L', description: 'Deep freeze capability, thick insulation, durable aluminum liner, manual defrost.', priceUsd: 380, imageUrl: '/images/real/refrigerator.jpg', category: 'Electronics & Gadgets', brand: 'Scanfrost', condition: 'Sealed Carton' },

  // ── Chargers ──────────────────────────────────────────────────
  { id: 'usb-c-pd-brick-65w', name: 'USB-C PD Fast Charger 65W', description: 'GaN technology, compact size, charges laptops and phones simultaneously.', priceUsd: 45, imageUrl: '/images/real/power-strip.jpg', category: 'Chargers', brand: 'Anker', condition: 'Brand New' },
  { id: 'laptop-charger-universal', name: 'Universal Laptop Charger Kit', description: 'Multiple tips included, compatible with Dell, HP, Lenovo, Asus, Acer.', priceUsd: 55, imageUrl: '/images/real/power-strip.jpg', category: 'Chargers', brand: 'Generic', condition: 'Factory Wrapped' },
  { id: 'power-station-ev-charger', name: 'Portable Power Station EV Charger', description: 'High-capacity battery pack, AC/DC outputs, emergency lighting, solar rechargeable.', priceUsd: 899, imageUrl: '/images/real/power-strip.jpg', category: 'Chargers', brand: 'EcoFlow', condition: 'Sealed Carton' },
  { id: 'travel-adapter-universal', name: 'Universal Travel Adapter', description: 'Works in 150+ countries, surge protection, multiple USB ports built-in.', priceUsd: 25, imageUrl: '/images/real/power-strip.jpg', category: 'Chargers', brand: 'EPICKA', condition: 'Brand New' },

  // ── Solar Panels ──────────────────────────────────────────────
  { id: 'portable-folding-solar-100w', name: 'Portable Folding Solar Panel 100W', description: 'Monocrystalline cells, waterproof ETFE surface, carry handle, kickstand included.', priceUsd: 180, imageUrl: '/images/real/solar-panel.jpg', category: 'Solar Panels', brand: 'Jackery', condition: 'Factory Wrapped' },
  { id: 'mono-panel-200w-roof', name: 'Monocrystalline Roof Solar Panel 200W', description: 'High efficiency PERC cells, tempered glass front, weather-resistant frame.', priceUsd: 250, imageUrl: '/images/real/solar-panel.jpg', category: 'Solar Panels', brand: 'Canadian Solar', condition: 'Sealed Carton' },
  { id: 'hybrid-solar-charger-kit', name: 'Hybrid Solar Charging Kit', description: 'Includes 100W panel, MPPT controller, and battery cables. Complete DIY starter set.', priceUsd: 420, imageUrl: '/images/real/solar-panel.jpg', category: 'Solar Panels', brand: 'Renogy', condition: 'Brand New' },

  // ── Wires & Cables ────────────────────────────────────────────
  { id: 'copper-house-wiring-roll', name: 'Pure Copper House Wiring Roll (100m)', description: 'Flame retardant PVC sheath, standard gauge sizes available, certified quality.', priceUsd: 120, imageUrl: '/images/real/electrical-wire.jpg', category: 'Wires & Cables', brand: 'Nigerian Cable Co.', condition: 'Sealed Carton' },
  { id: 'braided-usbc-cable-2m', name: 'Braided USB-C to USB-C Cable 2m', description: '100W power delivery, 480Mbps data transfer, nylon braided durability.', priceUsd: 18, imageUrl: '/images/real/electrical-wire.jpg', category: 'Wires & Cables', brand: 'Baseus', condition: 'Brand New' },
  { id: 'hdmi-2-1-cable-8k', name: 'HDMI 2.1 Cable 8K Ready (3m)', description: 'Ultra High Speed certification, dynamic HDR, eARC support, gold-plated connectors.', priceUsd: 22, imageUrl: '/images/real/electrical-wire.jpg', category: 'Wires & Cables', brand: 'Belkin', condition: 'Factory Wrapped' },
  { id: 'extension-strip-heavy-duty', name: 'Heavy Duty Extension Strip (6 Sockets)', description: 'Surge protected, fire-resistant casing, individual switches, 5-meter length.', priceUsd: 35, imageUrl: '/images/real/power-strip.jpg', category: 'Wires & Cables', brand: 'Schneider', condition: 'Brand New' },

  // ── Lighting & Bulbs ──────────────────────────────────────────
  { id: 'smart-led-bulb-e27', name: 'Smart LED Bulb E27 RGBW', description: 'Wi-Fi enabled, app control, voice assistant compatible, millions of colors.', priceUsd: 15, imageUrl: '/images/real/led-bulb.jpg', category: 'Lighting & Bulbs', brand: 'Philips Hue', condition: 'Brand New' },
  { id: 'edison-vintage-bulb', name: 'Edison Vintage Filament Bulb', description: 'Warm amber glow, decorative spiral filament, dimmable, retro aesthetic.', priceUsd: 12, imageUrl: '/images/real/edison-bulb.jpg', category: 'Lighting & Bulbs', brand: 'Sylvania', condition: 'Factory Wrapped' },
  { id: 'rgb-cob-strip-light', name: 'RGB COB LED Strip Light 5m', description: 'Dotless uniform illumination, IP65 water resistant, adhesive backing, remote control.', priceUsd: 28, imageUrl: '/images/real/led-bulb.jpg', category: 'Lighting & Bulbs', brand: 'Govee', condition: 'Sealed Carton' },
  { id: 'ceiling-panel-flat', name: 'Slim Ceiling Panel Light (Round)', description: 'Ultra-thin profile, flicker-free eye care, neutral white temperature, easy mounting.', priceUsd: 45, imageUrl: '/images/real/ceiling-lamp.jpg', category: 'Lighting & Bulbs', brand: 'Panasonic', condition: 'Brand New' },
];
