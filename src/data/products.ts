// src/data/products.ts
// Comprehensive tech catalog grounded in Jumia/Jiji-style realistic market pricing (NGN + USD)

export interface Product {
  id: string;
  name: string;
  description: string;
  priceUsd: number;
  imageUrl: string;
  category: string;
  brand: string;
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

const img = (seed: string, w = 800) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/600`;

export const products: Product[] = [
  // ── Computers & PCs ───────────────────────────────────────────
  { id: 'alienware-m16-r2', name: 'Alienware m16 R2 Gaming Laptop', description: 'Intel Core i9-14900HX, RTX 4080, 32GB DDR5, 2TB SSD, 16" QHD+ 240Hz.', priceUsd: 2499, imageUrl: img('alienware-m16'), category: 'Computers & PCs', brand: 'Alienware' },
  { id: 'alienware-x16-r2', name: 'Alienware x16 R2', description: 'Ultra-thin gaming beast — Intel i9, RTX 4090, 64GB RAM, 4TB SSD.', priceUsd: 3899, imageUrl: img('alienware-x16'), category: 'Computers & PCs', brand: 'Alienware' },
  { id: 'dell-xps-15-9530', name: 'Dell XPS 15 (9530)', description: 'Intel i7-13700H, 16GB LPDDR5, 512GB SSD, 15.6" OLED touch display.', priceUsd: 1499, imageUrl: img('dell-xps15'), category: 'Computers & PCs', brand: 'Dell' },
  { id: 'dell-latitude-5540', name: 'Dell Latitude 5540 Business', description: 'Intel i5-1345U, 16GB RAM, 512GB SSD, Windows 11 Pro, rugged build.', priceUsd: 1099, imageUrl: img('dell-lat5540'), category: 'Computers & PCs', brand: 'Dell' },
  { id: 'dell-inspiron-15-3530', name: 'Dell Inspiron 15 3530', description: 'Everyday laptop — Intel i5, 8GB RAM, 256GB SSD, FHD anti-glare screen.', priceUsd: 549, imageUrl: img('dell-insp15'), category: 'Computers & PCs', brand: 'Dell' },
  { id: 'hp-pavilion-15', name: 'HP Pavilion 15 eg3xxx', description: 'Intel i5-1335U, 16GB RAM, 512GB SSD, IPS micro-edge display.', priceUsd: 699, imageUrl: img('hp-pavilion15'), category: 'Computers & PCs', brand: 'HP' },
  { id: 'hp-elitebook-840-g10', name: 'HP EliteBook 840 G10', description: 'Business ultrabook — Intel i7-1365U, 32GB ECC RAM, 1TB SSD, Wolf Security.', priceUsd: 1599, imageUrl: img('hp-elite840'), category: 'Computers & PCs', brand: 'HP' },
  { id: 'hp-omen-16-wt0xxx', name: 'HP OMEN 16 Gaming Laptop', description: 'AMD Ryzen 9 7940HS, RTX 4070, 32GB DDR5, 1TB NVMe, 16.1" QHD 165Hz.', priceUsd: 1799, imageUrl: img('hp-omen16'), category: 'Computers & PCs', brand: 'HP' },
  { id: 'lenovo-thinkpad-x1-carbon-gen12', name: 'Lenovo ThinkPad X1 Carbon Gen 12', description: 'Intel Ultra 7, 32GB LPDDR5x, 1TB SSD, 14" 2.8K OLED, carbon-fibre chassis.', priceUsd: 2199, imageUrl: img('thinkpad-x1c12'), category: 'Computers & PCs', brand: 'Lenovo' },
  { id: 'lenovo-legion-pro-5i', name: 'Lenovo Legion Pro 5i Gen 9', description: 'Intel i7-14700HX, RTX 4070, 32GB DDR5, 1TB SSD, 16" WQXGA 240Hz.', priceUsd: 1699, imageUrl: img('legion-pro5i'), category: 'Computers & PCs', brand: 'Lenovo' },
  { id: 'lenovo-ideapad-slim-5', name: 'Lenovo IdeaPad Slim 5 16ABR8', description: 'AMD Ryzen 7 7730U, 16GB RAM, 512GB SSD, 16" WUXGA IPS.', priceUsd: 649, imageUrl: img('ideapad-slim5'), category: 'Computers & PCs', brand: 'Lenovo' },
  { id: 'macbook-pro-14-m3', name: 'MacBook Pro 14" M3', description: 'Apple M3 chip, 18GB unified memory, 512GB SSD, Liquid Retina XDR.', priceUsd: 1999, imageUrl: img('mbp14-m3'), category: 'Computers & PCs', brand: 'Apple' },
  { id: 'mac-studio-m2-max', name: 'Mac Studio M2 Max Workstation', description: 'M2 Max 12-core CPU / 30-core GPU, 32GB RAM, 1TB SSD, pro-grade I/O.', priceUsd: 2499, imageUrl: img('macstudio-m2max'), category: 'Computers & PCs', brand: 'Apple' },

  // ── Phones & Tablets ──────────────────────────────────────────
  { id: 'itel-p55-lite', name: 'itel P55 Lite', description: 'Budget Android — 6.6" HD+, 4GB RAM, 64GB storage, 5000mAh battery.', priceUsd: 69, imageUrl: img('itel-p55'), category: 'Phones & Tablets', brand: 'itel' },
  { id: 'samsung-galaxy-a15', name: 'Samsung Galaxy A15 5G', description: '6.5" Super AMOLED, Dimensity 6100+, 4GB/128GB, 50MP triple camera.', priceUsd: 199, imageUrl: img('galaxy-a15'), category: 'Phones & Tablets', brand: 'Samsung' },
  { id: 'samsung-galaxy-s24-ultra', name: 'Samsung Galaxy S24 Ultra', description: 'Snapdragon 8 Gen 3, 12GB RAM, 256GB, 200MP camera, S Pen built-in.', priceUsd: 1299, imageUrl: img('galaxy-s24u'), category: 'Phones & Tablets', brand: 'Samsung' },
  { id: 'huawei-nova-12-se', name: 'Huawei Nova 12 SE', description: '6.67" OLED, Snapdragon 680, 8GB/256GB, 108MP main sensor.', priceUsd: 249, imageUrl: img('huawei-nova12se'), category: 'Phones & Tablets', brand: 'Huawei' },
  { id: 'tecno-camon-30', name: 'Tecno Camon 30 Premier', description: 'MediaTek Dimensity 8200 Ultimate, 12GB/512GB, 50MP Sony IMX sensor.', priceUsd: 349, imageUrl: img('tecno-camon30'), category: 'Phones & Tablets', brand: 'Tecno' },
  { id: 'nokia-g42', name: 'Nokia G42 5G', description: 'Snapdragon 480+, 6GB/128GB, 50MP camera, 3-year OS updates promise.', priceUsd: 179, imageUrl: img('nokia-g42'), category: 'Phones & Tablets', brand: 'Nokia' },
  { id: 'iphone-15-pro-max', name: 'iPhone 15 Pro Max', description: 'A17 Pro chip, titanium frame, 48MP fusion camera, 256GB storage.', priceUsd: 1199, imageUrl: img('iphone15promax'), category: 'Phones & Tablets', brand: 'Apple' },
  { id: 'redmi-note-13-pro', name: 'Redmi Note 13 Pro 5G', description: 'Snapdragon 7s Gen 2, 8GB/256GB, 200MP HP3 sensor, 120Hz AMOLED.', priceUsd: 279, imageUrl: img('redmi-note13pro'), category: 'Phones & Tablets', brand: 'Redmi' },
  { id: 'redmagic-9-pro', name: 'REDMAGIC 9 Pro Gaming Phone', description: 'Snapdragon 8 Gen 3, 16GB/512GB, active cooling fan, 165Hz AMOLED.', priceUsd: 599, imageUrl: img('redmagic9pro'), category: 'Phones & Tablets', brand: 'RedMagic' },
  { id: 'vivo-v30-pro', name: 'Vivo V30 Pro', description: 'Dimensity 8200, 12GB/512GB, Zeiss optics portrait lens suite.', priceUsd: 449, imageUrl: img('vivo-v30pro'), category: 'Phones & Tablets', brand: 'Vivo' },
  { id: 'infinix-hot-40-pro', name: 'Infinix Hot 40 Pro', description: 'Helio G99, 8GB/256GB, 120Hz display, 108MP AI camera.', priceUsd: 159, imageUrl: img('infinix-hot40pro'), category: 'Phones & Tablets', brand: 'Infinix' },
  { id: 'ipad-air-m2-11', name: 'iPad Air 11" M2', description: 'Apple M2 chip, 128GB, Wi-Fi + Cellular ready, supports Apple Pencil Pro.', priceUsd: 599, imageUrl: img('ipadair-m2'), category: 'Phones & Tablets', brand: 'Apple' },
  { id: 'samsung-tab-a9-plus', name: 'Samsung Galaxy Tab A9+', description: '11" TFT, Snapdragon 695, 4GB/64GB, quad speakers, DeX lite mode.', priceUsd: 249, imageUrl: img('tab-a9plus'), category: 'Phones & Tablets', brand: 'Samsung' },

  // ── Electronics & Gadgets ─────────────────────────────────────
  { id: 'lg-oled-c3-55', name: 'LG OLED evo C3 55"', description: 'Self-lit OLED, α9 Gen6 AI processor, Dolby Vision IQ, 4× HDMI 2.1.', priceUsd: 1299, imageUrl: img('lg-oled-c3'), category: 'Electronics & Gadgets', brand: 'LG' },
  { id: 'hisense-u6k-65', name: 'Hisense U6K 65" ULED 4K', description: 'Mini-LED backlight, Quantum Dot Colour, 120Hz native refresh rate.', priceUsd: 799, imageUrl: img('hisense-u6k'), category: 'Electronics & Gadgets', brand: 'Hisense' },
  { id: 'sony-bravia-xr-55', name: 'Sony BRAVIA XR-55 (A80L)', description: 'Cognitive Processor XR, Acoustic Surface Audio+, Google TV built-in.', priceUsd: 1499, imageUrl: img('sony-bravia-xr'), category: 'Electronics & Gadgets', brand: 'Sony' },
  { id: 'binatone-electric-cooker', name: 'Binatone Electric Gas Cooker 4-Burner', description: 'Dual fuel oven + 4 gas burners, stainless steel body, auto ignition.', priceUsd: 329, imageUrl: img('binatone-cooker'), category: 'Electronics & Gadgets', brand: 'Binatone' },
  { id: 'kenwood-kettle-17l', name: 'Kenwood 1.7L Stainless Steel Kettle', description: '2200W rapid boil, cordless swivel base, water level indicator, dry-boil protection.', priceUsd: 39, imageUrl: img('kenwood-kettle'), category: 'Electronics & Gadgets', brand: 'Kenwood' },
  { id: 'nutribullet-blender', name: 'NutriBullet Pro High-Speed Blender', description: '900W motor, BPA-free cups, crushes ice and frozen fruit effortlessly.', priceUsd: 89, imageUrl: img('nutribullet'), category: 'Electronics & Gadgets', brand: 'NutriBullet' },
  { id: 'sharp-microwave-rg80', name: 'Sharp R-802H Microwave Oven 28L', description: '900W grill + microwave combo, defrost timer, child lock, easy-clean interior.', priceUsd: 159, imageUrl: img('sharp-micro'), category: 'Electronics & Gadgets', brand: 'Sharp' },
  { id: 'scanfrost-mini-freezer', name: 'Scanfrost Mini Freezer 100L', description: 'Compact chest freezer, ideal for shops and homes, energy-efficient compressor.', priceUsd: 249, imageUrl: img('scanfrost-mini'), category: 'Electronics & Gadgets', brand: 'Scanfrost' },
  { id: 'hisense-big-freezer-300l', name: 'Hisense Big Freezer 300L', description: 'Vertical upright freezer, fast-freeze function, adjustable shelves, door alarm.', priceUsd: 499, imageUrl: img('hisense-freezer'), category: 'Electronics & Gadgets', brand: 'Hisense' },
  { id: 'liebherr-fridge-400l', name: 'Liebherr Fridges & Freezers Combo 400L', description: 'NoFrost technology, BioFresh compartments, LED lighting, quiet operation.', priceUsd: 1199, imageUrl: img('liebherr-combo'), category: 'Electronics & Gadgets', brand: 'Liebherr' },
  { id: 'samsung-double-door-fridge', name: 'Samsung Double Door Refrigerator 500L', description: 'Digital Inverter Compressor, All-Around Cooling, convertible freezer zone.', priceUsd: 749, imageUrl: img('samsung-fridge'), category: 'Electronics & Gadgets', brand: 'Samsung' },
  { id: 'playstation-5-slim', name: 'PlayStation 5 Slim Digital Edition', description: 'Next-gen console with ultra-fast SSD, DualSense controller, ray tracing.', priceUsd: 449, imageUrl: img('ps5-slim'), category: 'Electronics & Gadgets', brand: 'Sony' },

  // ── Chargers ──────────────────────────────────────────────────
  { id: 'anker-65w-usbc-pd', name: 'Anker 65W USB-C GaN Fast Charger', description: 'Nano II brick, single-port PD 3.0, charges laptops and phones at full speed.', priceUsd: 39, imageUrl: img('anker-65w'), category: 'Chargers', brand: 'Anker' },
  { id: 'ugreen-100w-duo', name: 'UGREEN 100W Duo Port USB-C Charger', description: 'Two-port GaN charger, intelligent power split, PPS compatible.', priceUsd: 55, imageUrl: img('ugreen-100w'), category: 'Chargers', brand: 'UGREEN' },
  { id: 'apple-20w-usb-c', name: 'Apple 20W USB-C Power Adapter', description: 'Official fast charge adapter for iPhone 15 series and iPad mini.', priceUsd: 19, imageUrl: img('apple-20w'), category: 'Chargers', brand: 'Apple' },
  { id: 'samsung-45w-travel', name: 'Samsung 45W Travel Adapter USB-C', description: 'Super Fast Charging 2.0, compact foldable-prong design for travel.', priceUsd: 34, imageUrl: img('samsung-45w'), category: 'Chargers', brand: 'Samsung' },
  { id: 'dell-laptop-charger-130w', name: 'Dell 130W USB-C Laptop Charger', description: 'OEM barrel-to-USB-C adapter for Dell Latitude/XPS/Precision series.', priceUsd: 69, imageUrl: img('dell-130w'), category: 'Chargers', brand: 'Dell' },
  { id: 'hp-laptop-charger-65w', name: 'HP 65W Blue-Tip Laptop Charger', description: 'Original HP smart AC adapter with blue-tip connector, worldwide voltage.', priceUsd: 49, imageUrl: img('hp-65w'), category: 'Chargers', brand: 'HP' },
  { id: 'jackery-explorer-1000', name: 'Jackery Explorer 1000 Portable Power Station', description: '1002Wh LiFePO₄, 2000W output (surge 2500W), solar rechargeable, EV-ready outlets.', priceUsd: 899, imageUrl: img('jackery-1000'), category: 'Chargers', brand: 'Jackery' },
  { id: 'ecoflow-delta-2', name: 'EcoFlow DELTA 2 Power Station', description: '1024Wh expandable battery, X-Stream fast charge to 80% in 50 min, multiple outputs.', priceUsd: 999, imageUrl: img('ecoflow-delta2'), category: 'Chargers', brand: 'EcoFlow' },
  { id: 'universal-travel-adapter', name: 'Universal Travel Adapter (150+ Countries)', description: 'All-in-one plug adapter with 4 USB ports, surge protection, compact form factor.', priceUsd: 25, imageUrl: img('travel-adapter'), category: 'Chargers', brand: 'Generic' },
  { id: 'ev-charger-type2-7kw', name: 'EV Wallbox Type-2 Charger 7kW', description: 'Home EV charging station, smart scheduling, IP65 weatherproof, RFID access.', priceUsd: 549, imageUrl: img('ev-wallbox'), category: 'Chargers', brand: 'Wallbox' },

  // ── Solar Panels ──────────────────────────────────────────────
  { id: 'goal-zero-nomad-100', name: 'Goal Zero Nomad 100 Folding Solar Panel', description: 'Monocrystalline 100W, waterproof fabric shell, kickstand legs, carries like a book.', priceUsd: 299, imageUrl: img('nomad-100'), category: 'Solar Panels', brand: 'Goal Zero' },
  { id: 'renogy-200w-flexible', name: 'Renogy 200W Flexible Monocrystalline Panel', description: 'Bendable ETFE surface, ideal for RV roofs and boats, MC4 connectors included.', priceUsd: 279, imageUrl: img('renogy-200w'), category: 'Solar Panels', brand: 'Renogy' },
  { id: 'marstek-solar-kit-300w', name: 'MARSTEK Hybrid Solar-Charger Kit 300W', description: 'Panel + MPPT controller + battery charger bundle for off-grid cabins.', priceUsd: 449, imageUrl: img('marstek-kit'), category: 'Solar Panels', brand: 'Marstek' },
  { id: 'bluetti-ac200-portable', name: 'BLUETTI AC200P + PV200 Solar Bundle', description: '2000Wh portable station paired with 200W folding panel — complete home backup kit.', priceUsd: 2199, imageUrl: img('bluetti-ac200'), category: 'Solar Panels', brand: 'Bluetti' },
  { id: 'sunpower-400w-panel', name: 'SunPower 400W MAXeon Mono PERC Panel', description: 'High-efficiency residential panel, 25-year warranty, black frame aesthetic finish.', priceUsd: 389, imageUrl: img('sunpower-400w'), category: 'Solar Panels', brand: 'SunPower' },

  // ── Electronic Wires & Cables ─────────────────────────────────
  { id: 'braided-usbc-2m', name: 'Braided USB-C to USB-C Cable 2m (100W PD)', description: 'Nylon-braided E-Marked cable, 10Gbps data transfer, 100W Power Delivery rated.', priceUsd: 15, imageUrl: img('usbc-braid-2m'), category: 'Wires & Cables', brand: 'Anker' },
  { id: 'lightning-braided-1m', name: 'MFi Braided Lightning Cable 1m', description: 'Apple-certified Lightning connector, reinforced stress points, sync + fast charge.', priceUsd: 12, imageUrl: img('lightning-braid'), category: 'Wires & Cables', brand: 'Belkin' },
  { id: 'hdmi-2-1-8k-cable', name: 'HDMI 2.1 8K Certified Cable 3m', description: 'Ultra High Speed certified, 48Gbps bandwidth, dynamic HDR, eARC support.', priceUsd: 29, imageUrl: img('hdmi21-8k'), category: 'Wires & Cables', brand: 'Baseus' },
  { id: 'extension-strip-6socket', name: 'Heavy-Duty Extension Strip (6 Sockets, Surge Protected)', description: '2m cord, individually switched sockets, 1050J surge protector, fire-retardant housing.', priceUsd: 22, imageUrl: img('ext-strip-6'), category: 'Wires & Cables', brand: 'APC' },
  { id: 'house-wiring-copper-2-5mm', name: 'House Wiring Copper Cable 2.5mm² (100m Roll)', description: 'Pure copper conductor PVC insulated mains wire for domestic electrical installation.', priceUsd: 89, imageUrl: img('copper-wire-25'), category: 'Wires & Cables', brand: 'Cutrite' },
  { id: 'cat6-ethernet-50m', name: 'Cat6 Ethernet Cable 50m (Shielded)', description: 'Gigabit LAN patch cable, FTP shielding, moulded strain-relief boots.', priceUsd: 35, imageUrl: img('cat6-50m'), category: 'Wires & Cables', brand: 'UGREEN' },

  // ── Lighting & Bulbs ──────────────────────────────────────────
  { id: 'philips-hue-smart-bulb', name: 'Philips Hue Smart LED Bulb (E27, White & Color)', description: 'Wi-Fi connected, 16M colours, dimmable via app or voice assistant.', priceUsd: 49, imageUrl: img('hue-smart-bulb'), category: 'Lighting & Bulbs', brand: 'Philips' },
  { id: 'edison-vintage-bulb-set', name: 'Edison Vintage Filament Bulb Set (4-Pack, E27)', description: 'Warm 2200K amber glow, decorative spiral filament, dimmer-compatible.', priceUsd: 18, imageUrl: img('edison-vintage'), category: 'Lighting & Bulbs', brand: 'Sylvania' },
  { id: 'floodlight-led-50w', name: 'LED Floodlight 50W IP66 Outdoor', description: 'Daylight white 6500K, aluminium heat sink, dusk-to-dawn sensor optional.', priceUsd: 32, imageUrl: img('floodlight-50w'), category: 'Lighting & Bulbs', brand: 'Wipro' },
  { id: 'rgb-cob-strip-5m', name: 'RGB+CCT COB LED Strip Light 5m', description: 'Seamless dot-free glow, addressable IC, Bluetooth DMX controller included.', priceUsd: 45, imageUrl: img('cob-strip-5m'), category: 'Lighting & Bulbs', brand: 'Govee' },
  { id: 'ceiling-panel-60x60', name: 'Slim LED Ceiling Panel 60×60cm (40W)', description: 'Recessed/surface mount office panel, flicker-free, tri-colour tunable white.', priceUsd: 28, imageUrl: img('ceil-panel-60'), category: 'Lighting & Bulbs', brand: 'Osram' },
  { id: 'classic-pendant-light', name: 'Industrial Pendant Light Fixture (Black Metal)', description: 'Matte-black cage shade with brass fitting, hangs 1.2m adjustable drop.', priceUsd: 36, imageUrl: img('pendant-light'), category: 'Lighting & Bulbs', brand: 'IKEA' },
];