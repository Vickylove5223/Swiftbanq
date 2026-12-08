'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const people: { image: string; pos?: string; title: string; description: string; product: string }[] = [
  { image: '/images/serve-salary.jpg', title: 'Salary earners', description: 'Quick personal loans for emergencies and plans, disbursed fast.', product: 'Digital lending' },
  { image: '/images/serve-contractor-2.jpg', pos: '50% 25%', title: 'Contractors', description: 'Fund mobilisation, materials and payroll while you wait on contract payments.', product: 'Contract financing' },
  { image: '/images/serve-business-assets.jpg', title: 'Business owners', description: 'We fund you to acquire large assets and equipment like vehicles, machinery and buildings.', product: 'Asset financing' },
  { image: '/images/serve-freelancer.jpg', title: 'Freelancers', description: 'Get a loan to purchase the assets you need for your work, and invest with us to grow your savings.', product: 'Asset financing' },
  { image: '/images/serve-hospital.jpg', title: 'Hospitals and clinics', description: 'Get a loan to purchase medical equipment and the assets your clinic needs.', product: 'Equipment financing' },
  { image: '/images/serve-stock-backed.jpg', pos: '80% 40%', title: 'Stock-backed loans', description: 'Borrow against your shares, bonds, treasury bills and other securities without selling your investments.', product: 'Stock-backed loan' },
  { image: '/images/asset-finance-car.jpg', pos: '50% 30%', title: 'Car-Backed Loans', description: 'Get a quick personal loan to keep your vehicle on the road, with flexible repayment.', product: 'Personal loan' },
  { image: '/images/serve-school.jpg', title: 'Schools', description: 'Get a loan to purchase a school building, school buses, generators and other large assets.', product: 'Asset financing' },
  { image: '/images/serve-farmer.jpg', title: 'Farmers and agribusiness', description: 'Get a loan to purchase tractors, machinery and equipment for your farm.', product: 'Asset financing' },
  { image: '/images/serve-investor.jpg', title: 'Investors', description: 'Put idle funds to work in fixed deposits with competitive returns.', product: 'Investments' },
];

export function WhoWeServe({ className = '' }: { className?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setActive(Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    el?.addEventListener('scroll', update, { passive: true });
    return () => el?.removeEventListener('scroll', update);
  }, [update]);

  const activeRef = useRef(0);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const goTo = useCallback((index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const next = (index + people.length) % people.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
  }, []);

  const go = (dir: 1 | -1) => goTo(active + dir);

  // Auto-advance every 4.5s. Pauses while hovered or focused, and when the user prefers reduced motion.
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => goTo(activeRef.current + 1), 4500);
    return () => window.clearInterval(id);
  }, [paused, active, goTo]);

  const arrowCls =
    'flex h-12 w-12 items-center justify-center rounded-full border border-white/60 text-white backdrop-blur-sm transition-colors hover:bg-brand-yellow hover:border-brand-yellow hover:text-brand-dark';

  return (
    <div
      aria-label="Who we serve"
      className={`relative overflow-hidden rounded-[2rem] bg-brand-dark min-h-[560px] ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => window.setTimeout(() => setPaused(false), 6000)}
    >
      <div
        ref={trackRef}
        className="absolute inset-0 flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {people.map((p, i) => (
          <article key={p.title} className="relative h-full w-full shrink-0 snap-start">
            <Image
              src={p.image}
              alt={`${p.title} at work`}
              fill
              quality={78}
              priority={i === 0}
              sizes="(min-width: 1024px) 700px, 100vw"
              className="object-cover"
              style={{ objectPosition: p.pos ?? '50% 30%' }}
            />
          </article>
        ))}
      </div>

      {/* Overlays */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-black/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />

      <div className="pointer-events-none absolute inset-x-0 top-0 p-6 lg:p-9">
        <div className="mb-4 inline-flex items-center rounded-full border border-white/70 px-4 py-1.5 text-sm font-medium uppercase tracking-wide text-white">
          Who we serve
        </div>
        <h2 className="max-w-md text-4xl sm:text-5xl font-heading font-extrabold leading-[1.05] tracking-tight text-white">
          Financing for every kind of hustle.
        </h2>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 lg:p-9">
        <div className="min-w-0 max-w-md">
          <span className="mb-3 inline-flex rounded-full bg-brand-yellow px-4 py-1.5 text-sm font-bold text-brand-dark">{people[active]?.product}</span>
          <h3 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-white">{people[active]?.title}</h3>
          <p className="mt-2 text-lg text-white/90 font-medium leading-snug">{people[active]?.description}</p>
        </div>
        <div className="pointer-events-auto flex shrink-0 items-center gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Previous" className={arrowCls}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next" className={arrowCls}>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
