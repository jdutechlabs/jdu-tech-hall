// src/data/variants.ts
// Brand-accurate colour/variant options for each product.
// Colours reflect the real finishes each manufacturer actually ships.

export interface Variant {
  /** Display label, e.g. "Natural Titanium" */
  name: string;
  /** Hex used for the colour swatch chip */
  hex: string;
  /** Optional second hex for gradient swatches (metallic finishes) */
  hex2?: string;
  /** Free-form note shown on the detail page */
  note?: string;
}

/**
 * Variant map keyed by product id.
 * Products absent from this map fall back to a sensible generic set.
 */
export const VARIANTS: Record<string, Variant[]> = {
  // ── Computers & PCs ───────────────────────────────────────────
  'alienware-m16-r2': [
    { name: 'Alienware Black', hex: '#1c1c1e', note: 'Full-zip aluminium chassis with anodised finish' },
    { name: 'Aluminium White', hex: '#d8d8d4', note: 'Pearl white chassis, RGB perimeter lighting' },
    { name: 'Lunar Grey', hex: '#8e9196' },
  ],
  'dell-xps-15': [
    { name: 'Platinum Silver', hex: '#d5d6d8', hex2: '#b8babe', note: 'InfinityEdge display, CNC aluminium' },
    { name: 'Graphite Black', hex: '#2b2b2e', note: 'Carbon fibre palm rest' },
  ],
  'dell-latitude-3310': [
    { name: 'Black', hex: '#1e2124' },
    { name: 'Silver', hex: '#c9cbcd' },
  ],
  'hp-pavilion-15': [
    { name: 'Ceramic White', hex: '#eeeeec', note: '15.6" FHD IPS, natural aluminium' },
    { name: 'Nightfall Black', hex: '#2a2a2c' },
    { name: 'Mist Blue', hex: '#a8bfd0' },
  ],
  'hp-elitebook-840-g3': [
    { name: 'Silver', hex: '#c4c6c8', note: 'Business-grade magnesium chassis' },
    { name: 'Dark Grey', hex: '#4a4d50' },
  ],
  'hp-elitebook-840-g8': [
    { name: 'Silver', hex: '#c4c6c8', note: 'Windows 11 Pro, IR camera, fingerprint reader' },
    { name: 'Space Grey', hex: '#585c60' },
  ],
  'hp-probook-450': [
    { name: 'Silver', hex: '#c4c6c8' },
    { name: 'Black', hex: '#1e1e20' },
  ],
  'lenovo-thinkpad-t14': [
    { name: 'Black', hex: '#17181a', note: 'Carbon-fibre reinforced lid, MIL-STD-810H tested' },
    { name: 'Grey', hex: '#6e7276' },
  ],
  'lenovo-thinkpad-x1-carbon': [
    { name: 'Black', hex: '#161719', note: 'Carbon fibre + magnesium chassis, 1.12kg' },
  ],
  'msi-gaming-laptop': [
    { name: 'Black', hex: '#141416', note: 'Cooler Boost 5, RGB keyboard' },
    { name: 'Titanium Grey', hex: '#9a9da1' },
  ],
  'acer-aspire-5': [
    { name: 'Silver', hex: '#c6c8ca' },
    { name: 'Black', hex: '#232426' },
  ],
  'macbook-air-m3': [
    { name: 'Midnight', hex: '#1e2129', note: 'M3 chip, 13.6" Liquid Retina' },
    { name: 'Starlight', hex: '#e8dfd0' },
    { name: 'Space Grey', hex: '#b0b3b8' },
    { name: 'Silver', hex: '#e3e4e6' },
  ],
  'macbook-pro-13': [
    { name: 'Space Black', hex: '#1b1b1d', note: 'M2 Pro chip, XDR display' },
    { name: 'Silver', hex: '#e0e1e3' },
  ],
  'macbook-pro-16': [
    { name: 'Space Black', hex: '#1b1b1d', note: 'M1 Max, mini-LED, 32-core GPU' },
    { name: 'Silver', hex: '#e0e1e3' },
  ],

  // ── Phones & Tablets ──────────────────────────────────────────
  'iphone-15-pro-max': [
    { name: 'Natural Titanium', hex: '#bfb5a8', hex2: '#8e857a', note: 'A17 Pro chip, 5x telephoto' },
    { name: 'Blue Titanium', hex: '#5b6570', hex2: '#3d4650' },
    { name: 'White Titanium', hex: '#e6e3dd', hex2: '#c8c4bc' },
    { name: 'Black Titanium', hex: '#3a3a3c', hex2: '#1e1e20' },
  ],
  'iphone-15-pro': [
    { name: 'Natural Titanium', hex: '#bfb5a8', hex2: '#8e857a' },
    { name: 'Blue Titanium', hex: '#5b6570', hex2: '#3d4650' },
    { name: 'White Titanium', hex: '#e6e3dd', hex2: '#c8c4bc' },
    { name: 'Black Titanium', hex: '#3a3a3c', hex2: '#1e1e20' },
  ],
  'iphone-15': [
    { name: 'Pink', hex: '#f2c1c4', note: '48MP Main camera' },
    { name: 'Blue', hex: '#a9c6e0' },
    { name: 'Green', hex: '#bfd6c2' },
    { name: 'Yellow', hex: '#f5e08a' },
    { name: 'Black', hex: '#26282b' },
  ],
  'iphone-13-pro': [
    { name: 'Graphite', hex: '#4b4d50' },
    { name: 'Gold', hex: '#d9c1a0' },
    { name: 'Silver', hex: '#dcddde' },
    { name: 'Sierra Blue', hex: '#6d8199' },
  ],
  'samsung-galaxy-s24-ultra': [
    { name: 'Titanium Gray', hex: '#8d8f92', hex2: '#6e7174', note: '200MP camera, S Pen built-in' },
    { name: 'Titanium Black', hex: '#2c2d2f' },
    { name: 'Titanium Violet', hex: '#b1a2c4' },
    { name: 'Titanium Yellow', hex: '#e0d39b' },
    { name: 'Titanium Orange', hex: '#c98a63' },
  ],
  'samsung-galaxy-s24': [
    { name: 'Onyx Black', hex: '#232527' },
    { name: 'Marble Gray', hex: '#a9abad' },
    { name: 'Cobalt Violet', hex: '#6f5f9e' },
    { name: 'Amber Yellow', hex: '#e0c884' },
  ],
  'samsung-galaxy-a54': [
    { name: 'Awesome Black', hex: '#222426' },
    { name: 'Awesome Iceblue', hex: '#a9cbdc' },
    { name: 'Awesome Navy', hex: '#33405c' },
    { name: 'Awesome Lilac', hex: '#c3aed4' },
  ],
  'samsung-galaxy-z-fold': [
    { name: 'Phantom Black', hex: '#1e1f22' },
    { name: 'Ghost White', hex: '#e5e2dc' },
    { name: 'Grey', hex: '#c9c6c0' },
  ],
  'tecno-camon-30-premier': [
    { name: 'Basaltic Dark', hex: '#23252a', note: '50MP triple camera with OIS' },
    { name: 'Tuned Grey', hex: '#8d9095' },
    { name: 'Vibrant Blue', hex: '#3f6ea8' },
  ],
  'infinix-note-40-pro': [
    { name: 'Obsidian Black', hex: '#1e1f23' },
    { name: 'Vintage Green', hex: '#4d6b52' },
    { name: 'Titanium Gold', hex: '#b8a37c' },
  ],
  'infinix-hot-60-pro': [
    { name: 'Black', hex: '#1d1f22' },
    { name: 'Silver', hex: '#cfd1d3' },
  ],
  'itel-a70': [
    { name: 'Black', hex: '#1e2023' },
    { name: 'Blue', hex: '#3c5877' },
  ],
  'redmi-note-13-pro': [
    { name: 'Midnight Black', hex: '#1c1e21' },
    { name: 'Moonlight White', hex: '#e8e6e0' },
    { name: 'Ocean Teal', hex: '#3f7f88' },
    { name: 'Lavender', hex: '#b3a6cc' },
  ],
  'xiaomi-14t-pro': [
    { name: 'Titan Gray', hex: '#7f8286' },
    { name: 'Titan Black', hex: '#2b2d30' },
    { name: 'Titan Blue', hex: '#4a6a8c' },
  ],
  'huawei-pura-70': [
    { name: 'Black', hex: '#1c1d20', note: 'XMAGE quad camera, Kirin 9010' },
    { name: 'White', hex: '#eeece7' },
    { name: 'Red', hex: '#8e2b33' },
    { name: 'Green', hex: '#37554a' },
  ],
  'huawei-pura-70-ultra': [
    { name: 'Black', hex: '#1a1b1e', note: '1-inch retractable camera' },
    { name: 'White', hex: '#f0eee9' },
    { name: 'Red', hex: '#93303a' },
  ],
  'nokia-g42': [
    { name: 'So Purple', hex: '#6a5f86' },
    { name: 'So Green', hex: '#4f7359' },
    { name: 'So Grey', hex: '#8b8e92' },
  ],
  'google-pixel-8-pro': [
    { name: 'Obsidian', hex: '#202226' },
    { name: 'Porcelain', hex: '#e8e3da' },
    { name: 'Bay', hex: '#5c8fa8' },
    { name: 'Obsidian (Google Store exclusive)', hex: '#26282c' },
  ],
  'oneplus-13': [
    { name: 'Black Eclipse', hex: '#1d1f22', note: 'Snapdragon 8 Elite, 100W charging' },
    { name: 'Arctic Dawn', hex: '#dcdcdc' },
    { name: 'Midnight Ocean', hex: '#2c4056' },
  ],
  'moto-g54': [
    { name: 'Midnight Blue', hex: '#2a3550' },
    { name: 'Pearl White', hex: '#e8e7e3' },
    { name: 'Marshmallow Blue', hex: '#b6c9dd' },
  ],
  'sony-xperia-1': [
    { name: 'Black', hex: '#1a1b1d' },
    { name: 'Platinum Silver', hex: '#d2d3d5' },
    { name: 'Khaki Green', hex: '#6b7358' },
  ],
  'vivo-x100-pro': [
    { name: 'Asteroid Black', hex: '#1c1e22', note: 'Zeiss APO floating telephoto' },
    { name: 'Startrail Blue', hex: '#5a6d8f' },
    { name: 'Titanium Orange', hex: '#c07a55' },
  ],
  'ipad-air-m2': [
    { name: 'Space Grey', hex: '#b4b7ba', note: '11" Liquid Retina, M2 chip' },
    { name: 'Starlight', hex: '#e6ded0' },
    { name: 'Blue', hex: '#8fa5bd' },
    { name: 'Purple', hex: '#b5a3c4' },
  ],
  'ipad-air-5': [
    { name: 'Space Grey', hex: '#b4b7ba' },
    { name: 'Starlight', hex: '#e6ded0' },
    { name: 'Blue', hex: '#8fa5bd' },
    { name: 'Purple', hex: '#b5a3c4' },
  ],
  'ipad-pro-11': [
    { name: 'Space Black', hex: '#222326' },
    { name: 'Silver', hex: '#dedfe1' },
  ],

  // ── Electronics & Gadgets ─────────────────────────────────────
  'lg-oled-c4': [
    { name: 'Black', hex: '#1c1d1f', note: 'Self-lit OLED evo, α9 Gen7 AI Processor' },
  ],
  'sony-bravia-x90l': [
    { name: 'Black', hex: '#1d1e20' },
  ],
  'hisense-u8-n10': [
    { name: 'Black', hex: '#1c1d1f' },
  ],
  'playstation-5-slim': [
    { name: 'White', hex: '#f0f0f2', note: '1TB SSD, 4K 120Hz' },
    { name: 'Black', hex: '#26272a' },
    { name: 'Digital Edition', hex: '#3a3b3e' },
  ],
  'dji-mini-2': [
    { name: 'Light Grey', hex: '#d7d8da', note: '249g, 4K 60fps HDR' },
  ],
  'apple-watch-s9': [
    { name: 'Midnight', hex: '#2b2d31', note: '45mm case, S9 SiP' },
    { name: 'Starlight', hex: '#e3ddd0' },
    { name: 'Silver', hex: '#d7d8da' },
  ],
  'electric-gas-cooker': [
    { name: 'Stainless Steel', hex: '#c3c6c9', note: 'Dual burner, auto shutoff' },
    { name: 'Black Glass', hex: '#222326' },
  ],
  'lpg-two-burner-cooker': [
    { name: 'Stainless Steel', hex: '#c3c6c9' },
  ],
  'electric-kettle-1-7l': [
    { name: 'Stainless Steel', hex: '#c5c8cb', note: '1.7L, 360° swivel base' },
    { name: 'Black', hex: '#25272a' },
  ],
  'blender-powerful': [
    { name: 'Black', hex: '#212327', note: '1500W, BPA-free Tritan jar' },
    { name: 'White', hex: '#ececec' },
  ],
  'microwave-25l': [
    { name: 'Black Glass', hex: '#1e1f22', note: '25L digital, child lock' },
    { name: 'Silver', hex: '#c4c6c9' },
  ],
  'mini-fridge-compact': [
    { name: 'White', hex: '#eceeed', note: '90L, reversible hinge' },
    { name: 'Black', hex: '#26282b' },
  ],
  'big-fridge-double-door': [
    { name: 'Silver', hex: '#c0c3c6', note: '450L frost-free, inverter compressor' },
    { name: 'Black', hex: '#232528' },
  ],
  'chest-freezer-big': [
    { name: 'White', hex: '#eceded', note: '300L, aluminium liner' },
  ],

  // ── Chargers ──────────────────────────────────────────────────
  'usb-c-pd-brick-65w': [
    { name: 'Black', hex: '#1f2023', note: '65W GaN, 3 ports' },
    { name: 'White', hex: '#f0f0f1' },
  ],
  'laptop-charger-universal': [
    { name: 'Black', hex: '#202225' },
  ],
  'power-station-ev-charger': [
    { name: 'Black', hex: '#1c1d20', note: '1024Wh, AC/DC outputs' },
  ],
  'jackery-explorer-300': [
    { name: 'Orange', hex: '#d2691e', note: '282Wh LiFePO4, 300W output' },
    { name: 'Black', hex: '#232528' },
  ],
  'travel-adapter-universal': [
    { name: 'Black', hex: '#212327', note: '150+ countries, surge protection' },
    { name: 'White', hex: '#eeeeef' },
  ],
  'power-bank-20000': [
    { name: 'Black', hex: '#232529', note: '65W PD 3.0, LED display' },
  ],
  'belkin-surge-protector': [
    { name: 'White', hex: '#ededee' },
    { name: 'Black', hex: '#25272a' },
  ],

  // ── Solar Panels ──────────────────────────────────────────────
  'portable-folding-solar-100w': [
    { name: 'Black Frame', hex: '#232528', note: '100W monocrystalline, ETFE surface' },
  ],
  'portable-solar-charger-kit': [
    { name: 'Black', hex: '#232528' },
  ],
  'mono-panel-200w-roof': [
    { name: 'Black Frame', hex: '#212327', note: '200W PERC, tempered glass' },
  ],
  'solar-cell-panel': [
    { name: 'Black Frame', hex: '#212327', note: '12V/24V output' },
  ],
  'hybrid-solar-charger-kit': [
    { name: 'Black Frame', hex: '#232528' },
  ],

  // ── Wires & Cables ────────────────────────────────────────────
  'copper-house-wiring-roll': [
    { name: 'Red / Black / Yellow', hex: '#c0392b', hex2: '#1a1a1a', note: 'Flame-retardant PVC, 100m roll' },
    { name: 'Blue / Brown / Green', hex: '#2e5fa3', hex2: '#6b4423' },
  ],
  'braided-usbc-cable-2m': [
    { name: 'Black', hex: '#222426', note: '100W PD, nylon braided' },
    { name: 'Red', hex: '#b03a2e' },
  ],
  'usb-c-cable-1m': [
    { name: 'Black', hex: '#222426' },
    { name: 'White', hex: '#eeeeef' },
  ],
  'usb-c-cable-powerbank': [
    { name: 'Black', hex: '#222426', note: '5000mAh integrated battery' },
  ],
  'hdmi-2-1-cable-8k': [
    { name: 'Black', hex: '#222426', note: '8K, gold-plated connectors' },
  ],
  'extension-strip-heavy-duty': [
    { name: 'Black', hex: '#1f2124', note: '6 sockets, surge protected' },
    { name: 'White', hex: '#ededee' },
  ],
  'power-strip-multi-socket': [
    { name: 'Black', hex: '#212327' },
    { name: 'White', hex: '#eeeeef' },
  ],
  'electrical-wiring-copper': [
    { name: 'Copper', hex: '#b87333', note: 'Multi-strand PVC insulated' },
  ],

  // ── Lighting & Bulbs ──────────────────────────────────────────
  'smart-led-bulb-e27': [
    { name: 'Colour Changing', hex: '#7c3aed', hex2: '#06b6d4', note: 'RGBW, Wi-Fi + app control' },
    { name: 'White', hex: '#f3f3ef' },
  ],
  'led-bulb-standard': [
    { name: 'Cool White 6500K', hex: '#eaf2ff' },
  ],
  'edison-vintage-bulb': [
    { name: 'Warm Amber', hex: '#e0a34e', note: 'Spiral filament, dimmable' },
  ],
  'rgb-cob-strip-light': [
    { name: 'RGB', hex: '#e0407a', hex2: '#4a7ce8', note: '5m, IP65, remote control' },
  ],
  'led-strip-reel-5m': [
    { name: 'Warm White', hex: '#f0e2c0', note: 'SMD 5050, 24V DC' },
  ],
  'ceiling-panel-flat': [
    { name: 'White', hex: '#f1f1ef', note: 'Slim round panel, flicker-free' },
  ],
  'smart-table-lamp': [
    { name: 'White', hex: '#eceae6', note: 'RGBIC accent lighting' },
  ],
  'led-floodlight-100w': [
    { name: 'Black', hex: '#212327', note: '8000lm, IP66, motion sensor' },
  ],
  'ceiling-lamp-classic': [
    { name: 'Brushed Brass', hex: '#b08d57' },
    { name: 'Matte Black', hex: '#26282b' },
  ],
};

/** Fallback colours for any product without an explicit variant list. */
export function getVariants(productId: string, brand: string): Variant[] {
  const v = VARIANTS[productId];
  if (v && v.length) return v;
  return [
    { name: 'Black', hex: '#1e1f22' },
    { name: 'Silver', hex: '#c5c8cb' },
    { name: 'White', hex: '#f0f0ef' },
    { name: `${brand} Signature`, hex: '#4a5568' },
  ];
}
