// src/components/HeroBanner.tsx
// Rotating, swipeable Ed-Tech & Pi GCV hero banner with auto-play and pause-on-hover

import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Slide {
  id: number;
  headline: string;
  subline: string;
  ctaLabel: string;
  ctaAction: 'store' | 'converter' | 'contact';
  gradient: string;
}

const slides: Slide[] = [
  {
    id: 1,
    headline: 'Tech Priced in Pi',
    subline: 'Shop gadgets, laptops & solar kits at locked GCV — no hidden markup.',
    ctaLabel: 'Shop Gadgets',
    ctaAction: 'store',
    gradient: 'from-orange-900/60 via-slate-900/80 to-indigo-900/60',
  },
  {
    id: 2,
    headline: 'Instant Currency Conversion',
    subline: 'Real-time NGN ↔ USD ↔ Pi calculator powered by open FX rates.',
    ctaLabel: 'Open Converter',
    ctaAction: 'converter',
    gradient: 'from-cyan-900/60 via-slate-900/80 to-purple-900/60',
  },
  {
    id: 3,
    headline: 'Custom Orders & Bulk Deals',
    subline: 'Need a specific build or bulk pricing? Send us an inquiry directly.',
    ctaLabel: 'Request Custom Order',
    ctaAction: 'contact',
    gradient: 'from-emerald-900/60 via-slate-900/80 to-orange-900/60',
  },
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
    if (!paused) {
      timerRef.current = setInterval(next, 5000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [paused, next]);

  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > 50) prev();
    else if (diff < -50) next();
  };

  const slide = slides[current];

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl border border-slate-700/50 shadow-lg mb-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`} />
      <div className="absolute inset-0 backdrop-blur-sm bg-slate-950/30" />

      {/* Content */}
      <div className="relative z-10 px-6 sm:px-10 py-12 sm:py-16 min-h-[220px] flex flex-col justify-center">
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight">
          {slide.headline}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
          {slide.subline}
        </p>
        <button
          onClick={() => onNavigate(slide.ctaAction)}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-all shadow-lg shadow-orange-600/25 self-start"
        >
          {slide.ctaLabel}
        </button>
      </div>

      {/* Controls */}
      <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-800/60 hover:bg-slate-700/80 text-white transition-colors z-20" aria-label="Previous slide">
        <ChevronLeft size={20} />
      </button>
      <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-800/60 hover:bg-slate-700/80 text-white transition-colors z-20" aria-label="Next slide">
        <ChevronRight size={20} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-orange-500 scale-125' : 'bg-slate-500/50 hover:bg-slate-400'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}