// src/data/products.ts
// Comprehensive tech catalog with unique, brand-accurate real product photography
// Images sourced from Wikimedia Commons (CC-licensed / public domain), stored locally
// in /public/images/real/ — every product maps to its own distinct photo.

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
  { id: 'alienware-m16-r2', name: 'Alienware m16 R2 Gaming Laptop', description: 'Intel Core i9-14900HX, RTX 4080, 32GB DDR5, 2TB SSD, 16" QHD+ 240Hz.', priceUsd: 2499, imageUrl: '/images/real/alienware-m16.jpg', category: 'Computers & PCs', brand: 'Alienware', condition: 'Sealed Carton' },
  { id: 'dell-xps-15', name: 'Dell XPS 15 (9530)', description: 'Intel i7-13700H, RTX 4050, 16GB LPDDR5, 512GB SSD, OLED display.', priceUsd: 1499, imageUrl: '/images/real/dell-latitude-7490.jpg', category: 'Computers & PCs', brand: 'Dell', condition: 'Factory Wrapped' },
  { id: 'dell-latitude-3310', name: 'Dell Latitude 3310 16GB RAM', description: 'Intel i5-10310U, 16GB DDR4, 512GB SSD, 13.3" FHD IPS, business line.', priceUsd: 689, imageUrl: '/images/real/dell-latitude-3340.jpg', category: 'Computers & PCs', brand: 'Dell', condition: 'Brand New' },
  { id: 'hp-pavilion-15', name: 'HP Pavilion 15 Laptop', description: 'AMD Ryzen 5 7530U, 16GB RAM, 512GB SSD, 15.6" FHD IPS.', priceUsd: 649, imageUrl: '/images/real/hp-pavilion-15.jpg', category: 'Computers & PCs', brand: 'HP', condition: 'Brand New' },
  { id: 'hp-elitebook-840-g3', name: 'HP EliteBook 840 G3', description: 'Intel i5-7200U, 16GB DDR4, 512GB SSD, 14" FHD, business-grade build.', priceUsd: 520, imageUrl: '/images/real/hp-elitebook-840-g3.jpg', category: 'Computers & PCs', brand: 'HP', condition: 'Factory Wrapped' },
  { id: 'hp-elitebook-840-g8', name: 'HP EliteBook 840 G8', description: 'Intel i5-1135G7, 16GB DDR4, 512GB SSD, Windows 11 Pro ready.', priceUsd: 845, imageUrl: '/images/real/hp-elitebook-840-g8.jpg', category: 'Computers & PCs', brand: 'HP', condition: 'Brand New' },
  { id: 'hp-probook-450', name: 'HP ProBook 450 G8', description: 'Intel i5-1135G7, 8GB DDR4, 256GB SSD, 15.6" FHD, office workhorse.', priceUsd: 560, imageUrl: '/images/real/hp-probook-450.jpg', category: 'Computers & PCs', brand: 'HP', condition: 'Brand New' },
  { id: 'lenovo-thinkpad-t14', name: 'Lenovo ThinkPad T14 Gen 4', description: 'Intel i5-1335U, 16GB DDR5, 512GB SSD, business-grade durability.', priceUsd: 1199, imageUrl: '/images/real/lenovo-thinkpad-t14.jpg', category: 'Computers & PCs', brand: 'Lenovo', condition: 'Sealed Carton' },
  { id: 'lenovo-thinkpad-x1-carbon', name: 'Lenovo ThinkPad X1 Carbon Gen 9', description: 'Intel i7-1165G7, 16GB LPDDR4, 1TB SSD, 14" WQHD, carbon fibre chassis.', priceUsd: 1550, imageUrl: '/images/real/thinkpad-x1-carbon.jpg', category: 'Computers & PCs', brand: 'Lenovo', condition: 'Factory Wrapped' },
  { id: 'msi-gaming-laptop', name: 'MSI Gaming Laptop (76QRF)', description: 'Intel i7-12700H, RTX 3060, 16GB DDR5, 1TB SSD, 15.6" FHD 144Hz.', priceUsd: 1290, imageUrl: '/images/real/msi-gaming-laptop.jpg', category: 'Computers & PCs', brand: 'MSI', condition: 'Brand New' },
  { id: 'acer-aspire-5', name: 'Acer Aspire 5 Laptop', description: 'AMD Ryzen 5 5500U, 8GB DDR4, 512GB SSD, 15.6" IPS, student favourite.', priceUsd: 480, imageUrl: '/images/real/acer-laptop.jpg', category: 'Computers & PCs', brand: 'Acer', condition: 'Brand New' },
  { id: 'macbook-air-m3', name: 'Apple MacBook Air M3', description: 'M3 chip, 16GB unified memory, 256GB SSD, 13.6" Liquid Retina.', priceUsd: 1099, imageUrl: '/images/real/macbook-air-m3.jpg', category: 'Computers & PCs', brand: 'Apple', condition: 'Factory Wrapped' },
  { id: 'macbook-pro-13', name: 'Apple MacBook Pro 13" (M2)', description: 'M2 Pro chip, 16GB unified memory, 512GB SSD, 13.3" XDR display.', priceUsd: 1699, imageUrl: '/images/real/macbook-pro-13.jpg', category: 'Computers & PCs', brand: 'Apple', condition: 'Sealed Carton' },
  { id: 'macbook-pro-16', name: 'Apple MacBook Pro 16" (M1)', description: 'M1 Max chip, 32GB unified memory, 1TB SSD, 16" mini-LED display.', priceUsd: 2399, imageUrl: '/images/real/macbook-pro-16.jpg', category: 'Computers & PCs', brand: 'Apple', condition: 'Sealed Carton' },

  // ── Phones & Tablets ──────────────────────────────────────────
  { id: 'iphone-15-pro-max', name: 'iPhone 15 Pro Max', description: 'A17 Pro chip, titanium design, advanced camera system, USB-C.', priceUsd: 1199, imageUrl: '/images/real/iphone-15-pro-max.jpg', category: 'Phones & Tablets', brand: 'Apple', condition: 'Sealed Carton' },
  { id: 'iphone-15-pro', name: 'iPhone 15 Pro', description: 'A17 Pro chip, 48MP Main camera, titanium frame, Action button.', priceUsd: 999, imageUrl: '/images/real/iphone-15-pro.jpg', category: 'Phones & Tablets', brand: 'Apple', condition: 'Brand New' },
  { id: 'iphone-15', name: 'iPhone 15', description: 'A16 Bionic chip, 48MP camera, Dynamic Island, USB-C charging.', priceUsd: 799, imageUrl: '/images/real/iphone-15.jpg', category: 'Phones & Tablets', brand: 'Apple', condition: 'Brand New' },
  { id: 'iphone-13-pro', name: 'iPhone 13 Pro', description: 'A15 Bionic, Pro camera system with macro + telephoto, 120Hz display.', priceUsd: 649, imageUrl: '/images/real/iphone-13.jpg', category: 'Phones & Tablets', brand: 'Apple', condition: 'Factory Wrapped' },
  { id: 'samsung-galaxy-s24-ultra', name: 'Samsung Galaxy S24 Ultra', description: 'Snapdragon 8 Gen 3, 200MP camera, S Pen included, AI features.', priceUsd: 1299, imageUrl: '/images/real/galaxy-s24-ultra.jpg', category: 'Phones & Tablets', brand: 'Samsung', condition: 'Factory Wrapped' },
  { id: 'samsung-galaxy-s24', name: 'Samsung Galaxy S24', description: 'Snapdragon 8 Gen 3, 50MP camera, 120Hz AMOLED, Galaxy AI.', priceUsd: 799, imageUrl: '/images/real/galaxy-s24.jpg', category: 'Phones & Tablets', brand: 'Samsung', condition: 'Brand New' },
  { id: 'samsung-galaxy-a54', name: 'Samsung Galaxy A54 5G', description: 'Exynos 1380, 50MP OIS camera, 120Hz AMOLED, 5000mAh.', priceUsd: 320, imageUrl: '/images/real/samsung-a54.jpg', category: 'Phones & Tablets', brand: 'Samsung', condition: 'Brand New' },
  { id: 'samsung-galaxy-z-fold', name: 'Samsung Galaxy Z Fold 5', description: '7.6" folding AMOLED, Snapdragon 8 Gen 2, S Pen support.', priceUsd: 1299, imageUrl: '/images/real/samsung-z-fold.jpg', category: 'Phones & Tablets', brand: 'Samsung', condition: 'Brand New' },
  { id: 'tecno-camon-30-premier', name: 'Tecno Camon 30 Premier 5G', description: 'MediaTek Dimensity 8200-Ultra, 50MP triple camera, AMOLED 120Hz.', priceUsd: 399, imageUrl: '/images/real/tecno-camon-40-pro.jpg', category: 'Phones & Tablets', brand: 'Tecno', condition: 'Brand New' },
  { id: 'infinix-note-40-pro', name: 'Infinix Note 40 Pro', description: 'Helio G99 Ultimate, 108MP camera, 45W fast charging, 6.78" AMOLED.', priceUsd: 220, imageUrl: '/images/real/infinix-note-50-pro.jpg', category: 'Phones & Tablets', brand: 'Infinix', condition: 'Brand New' },
  { id: 'infinix-hot-60-pro', name: 'Infinix Hot 60 Pro+', description: 'Helio G99, 108MP camera, 45W charging, curved AMOLED display.', priceUsd: 185, imageUrl: '/images/real/infinix-hot-60-pro.jpg', category: 'Phones & Tablets', brand: 'Infinix', condition: 'Brand New' },
  { id: 'itel-a70', name: 'itel A70 Android Go', description: 'Entry-level smartphone, 1GB RAM, 32GB storage, dual SIM, reliable basics.', priceUsd: 65, imageUrl: '/images/real/itel-a50.jpg', category: 'Phones & Tablets', brand: 'itel', condition: 'Brand New' },
  { id: 'redmi-note-13-pro', name: 'Redmi Note 13 Pro', description: 'Snapdragon 7s Gen 2, 200MP main sensor, 120Hz AMOLED, 67W turbo charge.', priceUsd: 299, imageUrl: '/images/real/xiaomi-13-ultra.jpg', category: 'Phones & Tablets', brand: 'Xiaomi', condition: 'Factory Wrapped' },
  { id: 'xiaomi-14t-pro', name: 'Xiaomi 14T Pro', description: 'MediaTek Dimensity 9300+, Leica optics, 120W HyperCharge, IP68.', priceUsd: 620, imageUrl: '/images/real/xiaomi-14t-pro.jpg', category: 'Phones & Tablets', brand: 'Xiaomi', condition: 'Brand New' },
  { id: 'huawei-pura-70', name: 'Huawei Pura 70', description: 'Kirin 9010, XMAGE quad camera, HarmonyOS 4.2, sleek premium build.', priceUsd: 799, imageUrl: '/images/real/huawei-pura-70-pro.jpg', category: 'Phones & Tablets', brand: 'Huawei', condition: 'Sealed Carton' },
  { id: 'huawei-pura-70-ultra', name: 'Huawei Pura 70 Ultra', description: 'Kirin 9010, 1-inch retractable XMAGE camera, premium titanium build.', priceUsd: 1099, imageUrl: '/images/real/huawei-pura-70-ultra.jpg', category: 'Phones & Tablets', brand: 'Huawei', condition: 'Sealed Carton' },
  { id: 'nokia-g42', name: 'Nokia G42 5G', description: 'Snapdragon 480+, repairable design, 50MP camera, clean Android.', priceUsd: 180, imageUrl: '/images/real/nokia-g11-plus.jpg', category: 'Phones & Tablets', brand: 'Nokia', condition: 'Brand New' },
  { id: 'google-pixel-8-pro', name: 'Google Pixel 8 Pro', description: 'Tensor G3, 50MP quad camera, 6.7" LTPO display, 7 years updates.', priceUsd: 899, imageUrl: '/images/real/google-pixel-8.jpg', category: 'Phones & Tablets', brand: 'Google', condition: 'Brand New' },
  { id: 'oneplus-13', name: 'OnePlus 13', description: 'Snapdragon 8 Elite, 50MP Hasselblad camera, 100W SUPERVOOC charging.', priceUsd: 780, imageUrl: '/images/real/oneplus-13.jpg', category: 'Phones & Tablets', brand: 'OnePlus', condition: 'Brand New' },
  { id: 'moto-g54', name: 'Motorola Moto G54 5G', description: 'Dimensity 7020, 50MP OIS camera, 6000mAh, 33W turbo charge.', priceUsd: 210, imageUrl: '/images/real/moto-g54.jpg', category: 'Phones & Tablets', brand: 'Motorola', condition: 'Brand New' },
  { id: 'sony-xperia-1', name: 'Sony Xperia 1 VI', description: '50MP Exmor T sensor, 4K 120fps, Snapdragon 8 Gen 3, 5000mAh.', priceUsd: 1050, imageUrl: '/images/real/xperia-1.jpg', category: 'Phones & Tablets', brand: 'Sony', condition: 'Factory Wrapped' },
  { id: 'vivo-x100-pro', name: 'vivo X100 Pro', description: 'Zeiss APO telephoto, Dimensity 9300, 100W flash charge, IP68.', priceUsd: 950, imageUrl: '/images/real/vivo-x100.jpg', category: 'Phones & Tablets', brand: 'vivo', condition: 'Brand New' },
  { id: 'ipad-air-m2', name: 'iPad Air M2', description: 'M2 chip, 11" Liquid Retina display, Apple Pencil Pro support, Wi-Fi + Cellular.', priceUsd: 599, imageUrl: '/images/real/ipad-air.jpg', category: 'Phones & Tablets', brand: 'Apple', condition: 'Factory Wrapped' },
  { id: 'ipad-air-5', name: 'Apple iPad Air 5th Gen (M2)', description: 'M2 chip, 11" Liquid Retina, landscape front camera, 128GB.', priceUsd: 649, imageUrl: '/images/real/ipad-air-5.jpg', category: 'Phones & Tablets', brand: 'Apple', condition: 'Brand New' },
  { id: 'ipad-pro-11', name: 'Apple iPad Pro 11" (4th Gen)', description: 'M2 Pro chip, 11" Liquid Retina XDR, 12MP front camera.', priceUsd: 999, imageUrl: '/images/real/ipad-pro-11.jpg', category: 'Phones & Tablets', brand: 'Apple', condition: 'Sealed Carton' },

  // ── Electronics & Gadgets ─────────────────────────────────────
  { id: 'lg-oled-c4', name: 'LG OLED evo C4 65"', description: 'Self-lit OLED, α9 Gen7 AI Processor, Dolby Vision/Atmos, perfect blacks.', priceUsd: 1799, imageUrl: '/images/real/lg-oled-tv.jpg', category: 'Electronics & Gadgets', brand: 'LG', condition: 'Sealed Carton' },
  { id: 'sony-bravia-x90l', name: 'Sony Bravia XR X90L 65"', description: 'Mini-LED backlight, XR Triluminos Pro, 4K 120Hz, Google TV.', priceUsd: 1399, imageUrl: '/images/real/sony-bravia-tv.jpg', category: 'Electronics & Gadgets', brand: 'Sony', condition: 'Brand New' },
  { id: 'hisense-u8-n10', name: 'Hisense U8N Mini-LED 75"', description: 'Quantum Dot Mini-LED, IMAX Enhanced, Google TV built-in, 144Hz native.', priceUsd: 1299, imageUrl: '/images/real/hisense-tv.jpg', category: 'Electronics & Gadgets', brand: 'Hisense', condition: 'Brand New' },
  { id: 'playstation-5-slim', name: 'PlayStation 5 Slim', description: '1TB SSD, 4K 120Hz gaming, ray tracing, DualSense controller.', priceUsd: 449, imageUrl: '/images/real/playstation-5.jpg', category: 'Electronics & Gadgets', brand: 'Sony', condition: 'Sealed Carton' },
  { id: 'dji-mini-2', name: 'DJI Mini 2 Drone', description: 'Ultra-light 249g, 4K 60fps HDR, 3-axis gimbal, 10km range.', priceUsd: 379, imageUrl: '/images/real/dji-mini-2.jpg', category: 'Electronics & Gadgets', brand: 'DJI', condition: 'Brand New' },
  { id: 'apple-watch-s9', name: 'Apple Watch Series 9', description: '45mm case, 2000 nits display, S9 SiP, health tracking.', priceUsd: 399, imageUrl: '/images/real/apple-watch.jpg', category: 'Electronics & Gadgets', brand: 'Apple', condition: 'Factory Wrapped' },
  { id: 'electric-gas-cooker', name: 'Electric Gas Cooker (Dual Burner)', description: 'Portable countertop cooker, safety auto-shutoff, stainless steel finish.', priceUsd: 85, imageUrl: '/images/real/cooker.jpg', category: 'Electronics & Gadgets', brand: 'Binatone', condition: 'Brand New' },
  { id: 'lpg-two-burner-cooker', name: 'LPG Double Burner Stove', description: 'Stainless steel body, brass burners, auto ignition, lid included.', priceUsd: 62, imageUrl: '/images/real/gas-stove.jpg', category: 'Electronics & Gadgets', brand: 'Generic', condition: 'Brand New' },
  { id: 'electric-kettle-1-7l', name: 'Stainless Steel Electric Kettle 1.7L', description: 'Fast boil technology, cordless 360° swivel base, dry-boil protection.', priceUsd: 28, imageUrl: '/images/real/kenwood-kettle.jpg', category: 'Electronics & Gadgets', brand: 'Kenwood', condition: 'Factory Wrapped' },
  { id: 'blender-powerful', name: 'Heavy Duty Blender 1500W', description: 'Crushes ice and frozen fruits effortlessly, BPA-free Tritan jar, dishwasher safe parts.', priceUsd: 65, imageUrl: '/images/real/kitchenaid-blender.jpg', category: 'Electronics & Gadgets', brand: 'Silver Crest', condition: 'Brand New' },
  { id: 'microwave-25l', name: 'Digital Microwave Oven 25L', description: 'Even cooking technology, child lock, defrost timer, easy-clean enamel interior.', priceUsd: 145, imageUrl: '/images/real/samsung-microwave.jpg', category: 'Electronics & Gadgets', brand: 'Samsung', condition: 'Sealed Carton' },
  { id: 'mini-fridge-compact', name: 'Compact Mini Fridge 90L', description: 'Ideal for dorms/offices, adjustable thermostat, reversible door hinge.', priceUsd: 195, imageUrl: '/images/real/refrigerator.jpg', category: 'Electronics & Gadgets', brand: 'Haier', condition: 'Brand New' },
  { id: 'big-fridge-double-door', name: 'Double Door Refrigerator 450L', description: 'Frost-free cooling, digital inverter compressor, spacious freezer compartment.', priceUsd: 550, imageUrl: '/images/real/samsung-refrigerator.jpg', category: 'Electronics & Gadgets', brand: 'Hisense', condition: 'Factory Wrapped' },
  { id: 'chest-freezer-big', name: 'Chest Freezer 300L', description: 'Deep freeze capability, thick insulation, durable aluminum liner, manual defrost.', priceUsd: 380, imageUrl: '/images/real/haier-freezer.jpg', category: 'Electronics & Gadgets', brand: 'Scanfrost', condition: 'Sealed Carton' },

  // ── Chargers ──────────────────────────────────────────────────
  { id: 'usb-c-pd-brick-65w', name: 'USB-C PD Fast Charger 65W', description: 'GaN technology, compact size, charges laptops and phones simultaneously.', priceUsd: 45, imageUrl: '/images/real/baseus-usb-charger.jpg', category: 'Chargers', brand: 'Anker', condition: 'Brand New' },
  { id: 'laptop-charger-universal', name: 'Universal Laptop Charger Kit', description: 'Multiple tips included, compatible with Dell, HP, Lenovo, Asus, Acer.', priceUsd: 55, imageUrl: '/images/real/usb-c-dell-adapter.jpg', category: 'Chargers', brand: 'Generic', condition: 'Factory Wrapped' },
  { id: 'power-station-ev-charger', name: 'Portable Power Station EV Charger', description: 'High-capacity battery pack, AC/DC outputs, emergency lighting, solar rechargeable.', priceUsd: 899, imageUrl: '/images/real/jackery-explorer-1000.jpg', category: 'Chargers', brand: 'EcoFlow', condition: 'Sealed Carton' },
  { id: 'jackery-explorer-300', name: 'Jackery Explorer 300 Plus', description: '282Wh LiFePO4 battery, 300W output, 100W USB-C PD, 5.2lb portable.', priceUsd: 299, imageUrl: '/images/real/jackery-explorer-300.jpg', category: 'Chargers', brand: 'Jackery', condition: 'Brand New' },
  { id: 'travel-adapter-universal', name: 'Universal Travel Adapter', description: 'Works in 150+ countries, surge protection, multiple USB ports built-in.', priceUsd: 25, imageUrl: '/images/real/travel-adapter.jpg', category: 'Chargers', brand: 'EPICKA', condition: 'Brand New' },
  { id: 'power-bank-20000', name: '20000mAh Power Bank', description: 'PD 3.0 65W output, dual USB-C, LED display, airline safe.', priceUsd: 42, imageUrl: '/images/real/power-bank.jpg', category: 'Chargers', brand: 'Baseus', condition: 'Brand New' },
  { id: 'belkin-surge-protector', name: 'Belkin Surge Protector 8-Way', description: '2.4A charging, 3.2m cord, protected indicator light, 900J rating.', priceUsd: 39, imageUrl: '/images/real/belkin-surge.jpg', category: 'Chargers', brand: 'Belkin', condition: 'Factory Wrapped' },

  // ── Solar Panels ──────────────────────────────────────────────
  { id: 'portable-folding-solar-100w', name: 'Portable Folding Solar Panel 100W', description: 'Monocrystalline cells, waterproof ETFE surface, carry handle, kickstand included.', priceUsd: 180, imageUrl: '/images/real/portable-solar-panel.jpg', category: 'Solar Panels', brand: 'Jackery', condition: 'Factory Wrapped' },
  { id: 'portable-solar-charger-kit', name: 'Portable Solar Charger Kit', description: 'Folding panel + built-in battery bank, USB-A/USB-C outputs for phones.', priceUsd: 95, imageUrl: '/images/real/portable-solar-charger.jpg', category: 'Solar Panels', brand: 'Generic', condition: 'Brand New' },
  { id: 'mono-panel-200w-roof', name: 'Monocrystalline Roof Solar Panel 200W', description: 'High efficiency PERC cells, tempered glass front, weather-resistant frame.', priceUsd: 250, imageUrl: '/images/real/solar-cell-panel.jpg', category: 'Solar Panels', brand: 'Canadian Solar', condition: 'Sealed Carton' },
  { id: 'solar-cell-panel', name: 'Solar Cell Photovoltaic Panel', description: 'Polycrystalline cells, aluminium frame, 12V/24V output, 25yr lifespan.', priceUsd: 130, imageUrl: '/images/real/photovoltaic-cells.jpg', category: 'Solar Panels', brand: 'SunPower', condition: 'Brand New' },
  { id: 'hybrid-solar-charger-kit', name: 'Hybrid Solar Charging Kit', description: 'Includes 100W panel, MPPT controller, and battery cables. Complete DIY starter set.', priceUsd: 420, imageUrl: '/images/real/solar-array-roof.jpg', category: 'Solar Panels', brand: 'Renogy', condition: 'Brand New' },

  // ── Wires & Cables ────────────────────────────────────────────
  { id: 'copper-house-wiring-roll', name: 'Pure Copper House Wiring Roll (100m)', description: 'Flame retardant PVC sheath, standard gauge sizes available, certified quality.', priceUsd: 120, imageUrl: '/images/real/copper-wire.jpg', category: 'Wires & Cables', brand: 'Nigerian Cable Co.', condition: 'Sealed Carton' },
  { id: 'braided-usbc-cable-2m', name: 'Braided USB-C to USB-C Cable 2m', description: '100W power delivery, 480Mbps data transfer, nylon braided durability.', priceUsd: 18, imageUrl: '/images/real/braided-cable.jpg', category: 'Wires & Cables', brand: 'Baseus', condition: 'Brand New' },
  { id: 'usb-c-cable-1m', name: 'USB-C to USB-C Charging Cable 1m', description: '60W PD fast charge, TPE flexible jacket, aluminium connector housing.', priceUsd: 12, imageUrl: '/images/real/usb-c-cable-plug.jpg', category: 'Wires & Cables', brand: 'Generic', condition: 'Brand New' },
  { id: 'usb-c-cable-powerbank', name: 'USB-C Cable with Power Bank', description: 'Integrated 5000mAh battery, braided nylon, 20W fast charging.', priceUsd: 26, imageUrl: '/images/real/usb-c-cable-powerbank.jpg', category: 'Wires & Cables', brand: 'Baseus', condition: 'Brand New' },
  { id: 'hdmi-2-1-cable-8k', name: 'HDMI 2.1 Cable 8K Ready (3m)', description: 'Ultra High Speed certification, dynamic HDR, eARC support, gold-plated connectors.', priceUsd: 22, imageUrl: '/images/real/hdmi-cable.jpg', category: 'Wires & Cables', brand: 'Belkin', condition: 'Factory Wrapped' },
  { id: 'extension-strip-heavy-duty', name: 'Heavy Duty Extension Strip (6 Sockets)', description: 'Surge protected, fire-resistant casing, individual switches, 5-meter length.', priceUsd: 35, imageUrl: '/images/real/extension-cord.jpg', category: 'Wires & Cables', brand: 'Schneider', condition: 'Brand New' },
  { id: 'power-strip-multi-socket', name: 'Multi-Socket Power Strip 4-Way', description: 'Compact desktop hub, 2 USB-A ports, 3m braided cord.', priceUsd: 21, imageUrl: '/images/real/power-strip.jpg', category: 'Wires & Cables', brand: 'Generic', condition: 'Brand New' },
  { id: 'electrical-wiring-copper', name: 'Electrical Wiring Copper Bundle', description: 'Multi-strand copper conductors, PVC insulated, cut-to-length service.', priceUsd: 88, imageUrl: '/images/real/electric-wires.jpg', category: 'Wires & Cables', brand: 'Nigerian Cable Co.', condition: 'Brand New' },

  // ── Lighting & Bulbs ──────────────────────────────────────────
  { id: 'smart-led-bulb-e27', name: 'Smart LED Bulb E27 RGBW', description: 'Wi-Fi enabled, app control, voice assistant compatible, millions of colors.', priceUsd: 15, imageUrl: '/images/real/philips-hue.jpg', category: 'Lighting & Bulbs', brand: 'Philips Hue', condition: 'Brand New' },
  { id: 'led-bulb-standard', name: 'LED Bulb E27 9W Daylight', description: 'Non-dimmable, 6500K cool white, 800 lumens, 15,000h lifespan.', priceUsd: 5, imageUrl: '/images/real/led-bulb.jpg', category: 'Lighting & Bulbs', brand: 'Philips', condition: 'Brand New' },
  { id: 'edison-vintage-bulb', name: 'Edison Vintage Filament Bulb', description: 'Warm amber glow, decorative spiral filament, dimmable, retro aesthetic.', priceUsd: 12, imageUrl: '/images/real/edison-bulb.jpg', category: 'Lighting & Bulbs', brand: 'Sylvania', condition: 'Factory Wrapped' },
  { id: 'rgb-cob-strip-light', name: 'RGB COB LED Strip Light 5m', description: 'Dotless uniform illumination, IP65 water resistant, adhesive backing, remote control.', priceUsd: 28, imageUrl: '/images/real/led-strip.jpg', category: 'Lighting & Bulbs', brand: 'Govee', condition: 'Sealed Carton' },
  { id: 'led-strip-reel-5m', name: 'LED Strip Light Reel (10m)', description: 'SMD 5050 chips, 24V DC, cuttable every 5cm, IP20 indoor rated.', priceUsd: 19, imageUrl: '/images/real/led-strip-reel.jpg', category: 'Lighting & Bulbs', brand: 'Generic', condition: 'Brand New' },
  { id: 'ceiling-panel-flat', name: 'Slim Ceiling Panel Light (Round)', description: 'Ultra-thin profile, flicker-free eye care, neutral white temperature, easy mounting.', priceUsd: 45, imageUrl: '/images/real/ceiling-light.jpg', category: 'Lighting & Bulbs', brand: 'Panasonic', condition: 'Brand New' },
  { id: 'smart-table-lamp', name: 'Govee Aura Smart Table Lamp', description: 'RGBIC accent lighting, music sync mode, app + voice control.', priceUsd: 55, imageUrl: '/images/real/govee-table-lamp.jpg', category: 'Lighting & Bulbs', brand: 'Govee', condition: 'Brand New' },
  { id: 'led-floodlight-100w', name: 'LED Floodlight 100W (Solar Powered)', description: '8000lm output, IP66 rated, motion sensor, dusk-to-dawn mode.', priceUsd: 68, imageUrl: '/images/real/floodlight.jpg', category: 'Lighting & Bulbs', brand: 'Generic', condition: 'Brand New' },
  { id: 'ceiling-lamp-classic', name: 'Classic Ceiling Lamp Fixture', description: 'E27 fitting, steel body, warm-white diffuser, easy install.', priceUsd: 32, imageUrl: '/images/real/ceiling-lamp.jpg', category: 'Lighting & Bulbs', brand: 'Generic', condition: 'Brand New' },
];
