// src/components/HeroBanner.tsx
// Professional, photo-backed rotating hero carousel with auto-play, swipe,
// keyboard navigation and progress indicators.

import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Zap, RefreshCw, Headphones } from 'lucide-react';

interface Slide {
  id: number;
  eyebrow: string;
  headline: string;
  subline: string;
  ctaLabel: string;
  ctaAction: 'store' | 'converter' | 'contact';
  image: string;
  /** Accent colour used for the eyebrow, CTA and glow */
  accent: string;
  /** rgba version of the accent for gradients */
  glow: string;
}

const slides: Slide[] = [
  {
    id: 1,
    eyebrow: 'Locked GCV Pricing',
    headline: 'Genuine Tech,\nPriced in Pi',
    subline: 'Shop brand-new laptops, flagship phones and solar kits at the locked Pi GCV rate — no hidden markup, ever.',
    ctaLabel: 'Shop the store',
    ctaAction: 'store',
    image: '/images/real/iphone-15-pro.jpg',
    accent: '#F68B1E',
    glow: 'rgba(246,139,30,0.35)',
  },
  {
    id: 2,
    eyebrow: 'Live FX Rates',
    headline: 'Instant Currency\nConversion',
    subline: 'See every price in NGN, USD and Pi side by side, converted with live open exchange rates in real time.',
    ctaLabel: 'Open the converter',
    ctaAction: 'converter',
    image: '/images/real/thinkpad-x1-carbon.jpg',
    accent: '#22D3EE',
    glow: 'rgba(34,211,238,0.35)',
  },
  {
    id: 3,
    eyebrow: 'Bulk & Custom Orders',
    headline: 'Built for Your\nBusiness',
    subline: 'Need a specific configuration, corporate pricing or bulk units? Send an inquiry and our team replies within a day.',
    ctaLabel: 'Request a quote',
    ctaAction: 'contact',
    image: '/images/real/jackery-explorer-1000.jpg',
    accent: '#34D399',
    glow: 'rgba(52,211,153,0.35)',
  },
];

const PERF = [
  { icon: Zap, label: 'Locked GCV rates' },
  { icon: RefreshCw, label: '7-day returns' },
  { icon: Headphones, label: 'Real support' },
];

interface Props {
  onNavigate: (action: 'store' | 'converter' | 'contact') => void;
}

export default function HeroBanner({ onNavigate }: Props) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    if (!paused) timerRef.current = setInterval(next, 6000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [paused, next]);

  // Arrow-key navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > 50) prev();
    else if (diff < -50) next();
  };

  return (
    <section
      className="relative w-full overflow-hidden rounded-2xl border border-slate-700/50 shadow-2xl mb-8 bg-slate-950 min-h-[420px] sm:min-h-[460px] lg:min-h-[500px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Featured promotions"
    >
      {/* ── Slide layers (cross-fade) ─────────────────────────── */}
      {slides.map((s, i) => {
        const active = i === current;
        return (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              active ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-hidden={!active}
          >
            {/* Photo backdrop */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={s.image}
                alt=""
                aria-hidden="true"
                className={`w-full h-full object-cover transition-transform duration-[7000ms] ease-out ${
                  active ? 'scale-105' : 'scale-100'
                }`}
                style={{ filter: 'saturate(0.85) contrast(1.05)' }}
              />
              {/* Legibility scrims */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/92 to-slate-950/35" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60" />
              <div
                className="absolute inset-0 opacity-40"
                style={{ background: `radial-gradient(120% 80% at 15% 50%, ${s.glow}, transparent 60%)` }}
              />
            </div>

            {/* Content */}
            <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 pb-24 sm:pb-28 min-h-[300px] sm:min-h-[340px] flex flex-col justify-center max-w-2xl">
              <span
                className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest backdrop-blur-sm"
                style={{ background: `${s.accent}1f`, color: s.accent, border: `1px solid ${s.accent}44` }}
              >
                {s.eyebrow}
              </span>

              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.08] tracking-tight whitespace-pre-line">
                {s.headline}
              </h2>

              <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-lg leading-relaxed">
                {s.subline}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onNavigate(s.ctaAction)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-slate-950 transition-all hover:brightness-110 active:scale-[0.98]"
                  style={{ background: s.accent, boxShadow: `0 10px 30px -8px ${s.glow}` }}
                >
                  {s.ctaLabel} <ArrowRight size={16} />
                </button>

                <div className="hidden sm:flex items-center gap-4 pl-3 ml-1 border-l border-white/15">
                  {PERF.map(({ icon: Icon, label }) => (
                    <span key={label} className="flex items-center gap-1.5 text-[11px] text-slate-400 whitespace-nowrap">
                      <Icon size={13} style={{ color: s.accent }} />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* ── Arrows ────────────────────────────────────────────── */}
      <button
        onClick={prev}
        className="absolute left-2 sm:left-4 bottom-16 sm:bottom-20 z-20 p-2 sm:p-2.5 rounded-full bg-slate-900/70 hover:bg-slate-800 border border-white/10 text-white backdrop-blur-sm transition-all hover:scale-105"
        aria-label="Previous slide"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={next}
        className="absolute right-2 sm:right-4 bottom-16 sm:bottom-20 z-20 p-2 sm:p-2.5 rounded-full bg-slate-900/70 hover:bg-slate-800 border border-white/10 text-white backdrop-blur-sm transition-all hover:scale-105"
        aria-label="Next slide"
      >
        <ChevronRight size={18} />
      </button>

      {/* ── Indicators with progress bar ──────────────────────── */}
      <div className="absolute bottom-4 left-6 sm:left-10 lg:left-14 flex items-center gap-2.5 z-20">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setCurrent(i)}
            className="group relative h-1 rounded-full overflow-hidden transition-all duration-300"
            style={{ width: i === current ? 44 : 20, background: 'rgba(255,255,255,0.22)' }}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === current}
          >
            {i === current && (
              <span
                key={`bar-${current}`}
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ background: s.accent, animation: 'hero-progress 6s linear forwards' }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-4 right-6 sm:right-10 lg:right-14 z-20 text-[11px] font-semibold text-slate-400 tabular-nums">
        <span className="text-white">{String(current + 1).padStart(2, '0')}</span>
        <span className="mx-1 text-slate-600">/</span>
        {String(slides.length).padStart(2, '0')}
      </div>
    </section>
  );
}
