'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { ApplyNowButton } from '@/components/ApplyNowButton';

export interface CalculatorContent {
  eyebrow: string;
  title: string;
  intro: string;
  points: string[];
  amountLabel: string;
  durationLabel: string;
  amount: { min: number; max: number; step: number; start: number };
  months: { min: number; max: number; start: number };
  cta: string;
}

const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`;

function Slider({
  label, value, min, max, step, format, onChange,
}: {
  label: string; value: number; min: number; max: number; step: number;
  format: (v: number) => string; onChange: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  const clamp = (v: number) => Math.min(max, Math.max(min, v));
  const btn = 'flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-dark text-brand-yellow hover:bg-brand-dark/85 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2';

  return (
    <div>
      <h3 className="text-3xl lg:text-4xl font-heading font-extrabold tracking-tight text-brand-dark leading-tight">{label}</h3>
      <div className="mt-12 flex items-center gap-4">
        <button type="button" className={btn} aria-label={`Decrease ${label}`} onClick={() => onChange(clamp(value - step))}>
          <Minus className="h-6 w-6" aria-hidden="true" />
        </button>
        <div className="relative flex-1">
          <span
            className="pointer-events-none absolute -top-11 -translate-x-1/2 rounded-lg bg-brand-yellow border border-brand-dark px-3 py-1 text-base font-bold text-brand-dark whitespace-nowrap"
            style={{ left: `calc(${pct}% + ${(0.5 - pct / 100) * 28}px)` }}
          >
            {format(value)}
          </span>
          <input
            type="range"
            aria-label={label}
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="swiftbanq-range w-full"
            style={{ ['--pct' as string]: `${pct}%` }}
          />
        </div>
        <button type="button" className={btn} aria-label={`Increase ${label}`} onClick={() => onChange(clamp(value + step))}>
          <Plus className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/** Split section after the hero: pitch on the left, a quick amount/duration picker on the right. */
export function ServiceCalculator({ content }: { content?: CalculatorContent }) {
  const [amount, setAmount] = useState(content?.amount.start ?? 0);
  const [months, setMonths] = useState(content?.months.start ?? 0);
  if (!content) return null;

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12">
          <div className="text-center max-w-4xl">
            <h2 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-heading font-extrabold tracking-tight leading-[1.04] text-brand-dark">
              {content.title}
            </h2>
            <p className="mt-6 text-xl sm:text-2xl lg:text-3xl text-gray-600 font-medium leading-snug">{content.intro}</p>
          </div>

          <div className="relative isolate w-full max-w-3xl pt-4">
            {/* Stacked card peeking out from behind, visible along the top edge (same as the homepage cards) */}
            <div className="absolute top-0 inset-x-6 sm:inset-x-8 h-full -z-10 rounded-[2.5rem] border border-brand-dark bg-brand-yellow" aria-hidden="true" />
            <div className="rounded-[2rem] border border-gray-300 bg-white p-6 sm:p-8 lg:p-10 space-y-12">
            <Slider
              label={content.amountLabel}
              value={amount}
              min={content.amount.min}
              max={content.amount.max}
              step={content.amount.step}
              format={naira}
              onChange={setAmount}
            />
            <Slider
              label={content.durationLabel}
              value={months}
              min={content.months.min}
              max={content.months.max}
              step={1}
              format={(v) => `${v} ${v === 1 ? 'month' : 'months'}`}
              onChange={setMonths}
            />
            <div>
              <ApplyNowButton
                variant="dark"
                iconClassName="w-8 h-8 text-lg"
                className="w-full px-10 py-4 rounded-full bg-brand-yellow text-brand-dark font-bold hover:bg-brand-yellow/90 transition-colors flex items-center justify-center gap-2 text-lg group"
              >
                {content.cta}
              </ApplyNowButton>
              <p className="mt-4 text-base text-gray-600 font-medium text-center">
                Final amount and terms are confirmed after review.
              </p>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
