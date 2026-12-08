'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Slide = {
  niche: string;
  line: string;
  src: string;
  alt: string;
};

const SLIDES: Slide[] = [
  {
    niche: 'Contractors',
    line: 'Contract and LPO financing to mobilise for the big jobs.',
    src: '/image-3.jpg',
    alt: 'Contractors and engineers on a construction site with heavy equipment',
  },
  {
    niche: 'Business owners',
    line: 'Loans to purchase the assets your business needs to grow.',
    src: '/image-01.jpg',
    alt: 'Small business owner reviewing documents at her desk',
  },
  {
    niche: 'Manufacturers',
    line: 'Asset and equipment financing to scale production.',
    src: '/images/asset-industrial.jpg',
    alt: 'Operations team working in an industrial control room',
  },
  {
    niche: 'Suppliers & Vendors',
    line: 'Invoice discounting to unlock cash tied up in unpaid invoices.',
    src: '/image 4.jpg',
    alt: 'Supplier shaking hands with a client after closing a deal',
  },
  {
    niche: 'Individuals & Families',
    line: 'Investment plans that help your savings grow.',
    src: '/9d39ee6d-9615-4289-9f68-1944b4d9b771.webp',
    alt: 'Friends smiling at a phone during a picnic',
  },
];

const INTERVAL_MS = 5000;

export function NicheCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = SLIDES.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, count]);

  return (
    <div
      className="relative w-full mt-8 md:mt-10 rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[16/8] lg:aspect-[16/7] bg-gray-100"
      role="region"
      aria-roledescription="carousel"
      aria-label="Who we finance"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; setPaused(true); }}
      onTouchEnd={(e) => {
        if (touchX.current !== null) {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        }
        touchX.current = null;
        setPaused(false);
      }}
    >
      <div
        className="flex h-full transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SLIDES.map((s, i) => (
          <div
            key={s.niche}
            className="relative w-full h-full shrink-0"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}: ${s.niche}`}
            aria-hidden={i !== index}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="(min-width: 1280px) 1216px, 100vw"
              quality={80}
              className="object-cover"
              priority={i === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute left-0 right-0 bottom-0 p-6 md:p-10 text-white">
              <span className="inline-block px-3 py-1 mb-3 rounded-full bg-brand-yellow text-brand-dark text-xs md:text-sm font-bold uppercase tracking-wide">
                We finance
              </span>
              <h3 className="text-2xl md:text-4xl font-heading font-extrabold tracking-tight !text-white">{s.niche}</h3>
              <p className="mt-2 text-sm md:text-lg text-white/85 max-w-xl">{s.line}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => go(index - 1)}
        aria-label="Previous slide"
        className="absolute top-1/2 -translate-y-1/2 left-3 md:left-5 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/85 hover:bg-white text-brand-dark flex items-center justify-center shadow transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        aria-label="Next slide"
        className="absolute top-1/2 -translate-y-1/2 right-3 md:right-5 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/85 hover:bg-white text-brand-dark flex items-center justify-center shadow transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute top-4 right-4 md:top-auto md:bottom-8 md:right-10 flex gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.niche}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show ${s.niche}`}
            aria-current={i === index}
            className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-brand-yellow' : 'w-2 bg-white/60 hover:bg-white'}`}
          />
        ))}
      </div>
    </div>
  );
}
