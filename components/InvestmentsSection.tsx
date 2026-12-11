import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BadgeCheck, Lock, TrendingUp } from 'lucide-react';

const WHATSAPP =
  'https://wa.me/2347086429380?text=Hi%20Swiftbanq!%20I%27d%20like%20to%20speak%20with%20your%20sales%20team%20about%20your%20financial%20services.';

function SlashMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} aria-hidden="true">
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <path key={`${r}-${c}`} d={`M${c * 38 + 14} ${r * 26} h18 l-14 22 h-18 z`} fill="currentColor" />
        )),
      )}
    </svg>
  );
}

type InvestmentsSectionProps = {
  /** Container width class so Homepage 1 (`max-w-7xl`) and Homepage 2 (`max-w-[1400px]`) match their layouts. */
  maxWidthClass?: string;
  /** Adds a subtle top hairline when preceded by another dark section. */
  topBorder?: boolean;
  /** Eyebrow tag style: `'home1'` uses the rounded pill outline, `'home2'` uses the square-dot dark badge. */
  eyebrowVariant?: 'home1' | 'home2';
  /** Optional bottom transition slot (used on Homepage 2). */
  bottomSlot?: React.ReactNode;
  /** Heading size/font classes (colour is fixed to white). */
  headingClass?: string;
  subtextClass?: string;
  /** Larger type, taller cards, avatar stack + badge arrow on the CTAs (used by Homepage 3). */
  largeCards?: boolean;
};

export function InvestmentsSection({
  maxWidthClass = 'max-w-[1400px]',
  topBorder = false,
  eyebrowVariant = 'home2',
  bottomSlot,
  largeCards = false,
  subtextClass = 'text-xl text-white/75 max-w-2xl leading-relaxed',
  headingClass = 'text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-extrabold tracking-tight leading-[1.06]',
}: InvestmentsSectionProps) {
  return (
    <section
      id="invest"
      className={`pt-20 md:pt-28 ${bottomSlot ? 'pb-0' : 'pb-20 md:pb-28'} bg-brand-dark text-white relative overflow-hidden scroll-mt-28 ${
        topBorder ? 'border-t border-white/10' : ''
      }`}
    >
      <SlashMark className="absolute -right-10 -top-10 w-[420px] text-white/[0.04]" />
      <div className={`relative ${maxWidthClass} mx-auto px-4 sm:px-6 lg:px-8`}>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-12">
          <div className="max-w-3xl">
          {eyebrowVariant === 'home1' ? (
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/40 text-sm font-medium tracking-wide text-white uppercase">
              SwiftBanq fixed deposits
            </div>
          ) : (
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-[11px] font-bold uppercase tracking-[0.14em] bg-white/10 text-white">
              <span className="w-1.5 h-1.5 bg-brand-yellow" aria-hidden="true" />
              SwiftBanq fixed deposits
            </span>
          )}
          <h2 className={`mt-6 ${headingClass} text-white`}>
            Start investing{' '}
            <span
              className="inline-flex items-center justify-center w-12 h-10 sm:w-14 sm:h-12 rounded-2xl bg-brand-yellow text-brand-dark align-middle mx-1"
              aria-hidden="true"
            >
              <TrendingUp className="w-6 h-6 sm:w-7 sm:h-7" />
            </span>{' '}
            from <span className="text-brand-yellow">₦500,000</span>
          </h2>
          </div>
          <p className={`mt-0 lg:max-w-md lg:pb-2 ${subtextClass}`}>
            {largeCards ? 'Invest in fixed deposits in Naira or Dollar. Minimum ₦500,000, no maximum limit, and returns of up to 20% p.a.' : 'Invest in fixed deposits in Naira or Dollar, minimum ₦500,000 with no maximum limit, and returns of up to 20% p.a.'}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7">
          {/* Card 1: Fixed deposit options in Naira & Dollar */}
          <div className="flex flex-col">
            <div className={largeCards ? "rounded-[2rem] bg-brand-yellow p-6 sm:p-7 h-[420px] flex flex-col justify-center gap-3.5 overflow-hidden text-brand-dark" : "rounded-[2rem] bg-brand-yellow p-6 sm:p-7 h-[370px] flex flex-col justify-center gap-3.5 overflow-hidden text-brand-dark"}>
              <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
                <div className={largeCards ? "w-14 h-14 rounded-xl bg-brand-dark text-brand-yellow flex items-center justify-center font-extrabold text-2xl shrink-0" : "w-14 h-14 rounded-xl bg-brand-dark text-brand-yellow flex items-center justify-center font-extrabold text-xl shrink-0"}>
                  ₦
                </div>
                <div className="min-w-0 flex-1">
                  <p className={largeCards ? "font-bold text-lg sm:text-xl text-brand-dark truncate" : "font-bold text-sm sm:text-base text-brand-dark truncate"}>Naira Fixed Deposit</p>
                  <p className={largeCards ? "text-base font-semibold text-emerald-700 mt-0.5" : "text-xs font-semibold text-emerald-700 mt-0.5"}>Up to 20% returns p.a.</p>
                  <div className={largeCards ? "mt-2 flex items-center gap-4 text-sm text-gray-500 font-semibold" : "mt-2 flex items-center gap-4 text-xs text-gray-500 font-semibold"}>
                    <span>₦500,000 Min</span>
                    <span>No Max</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
                <div className={largeCards ? "w-14 h-14 rounded-xl bg-[#D9EEE8] text-brand-dark flex items-center justify-center font-extrabold text-2xl shrink-0" : "w-14 h-14 rounded-xl bg-[#D9EEE8] text-brand-dark flex items-center justify-center font-extrabold text-xl shrink-0"}>
                  $
                </div>
                <div className="min-w-0 flex-1">
                  <p className={largeCards ? "font-bold text-lg sm:text-xl text-brand-dark truncate" : "font-bold text-sm sm:text-base text-brand-dark truncate"}>Dollar Fixed Deposit</p>
                  <p className={largeCards ? "text-base font-semibold text-emerald-700 mt-0.5" : "text-xs font-semibold text-emerald-700 mt-0.5"}>Fixed USD yield</p>
                  <div className={largeCards ? "mt-2 flex items-center gap-4 text-sm text-gray-500 font-semibold" : "mt-2 flex items-center gap-4 text-xs text-gray-500 font-semibold"}>
                    <span>Flexible tenure</span>
                    <span>No Max</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/85 rounded-2xl p-4 shadow-sm flex items-center justify-between gap-3">
                <div>
                  <p className={largeCards ? "font-bold text-lg text-brand-dark" : "font-bold text-sm text-brand-dark"}>Fixed Tenure Plans</p>
                  <p className={largeCards ? "text-sm text-gray-600 font-medium" : "text-xs text-gray-600 font-medium"}>90, 180 &amp; 365 days</p>
                </div>
                <span className={largeCards ? "px-3 py-1 rounded-full bg-brand-dark text-brand-yellow text-sm font-bold shrink-0" : "px-3 py-1 rounded-full bg-brand-dark text-brand-yellow text-xs font-bold shrink-0"}>
                  NGN &amp; USD
                </span>
              </div>
            </div>

            <h3 className="mt-6 text-xl font-bold text-white tracking-tight">
              Naira &amp; Dollar fixed deposits
            </h3>
            <p className="mt-2.5 text-xl text-white/70 leading-relaxed">
              {largeCards ? 'Invest exclusively in secure fixed deposit plans in Naira or Dollar, with short-term or long-term tenures that fit your goals.' : 'Invest exclusively in secure fixed deposit plans in Naira or Dollar, choose short-term or long-term tenures that fit your goals.'}
            </p>
          </div>

          {/* Card 2: Competitive returns */}
          <div className="flex flex-col">
            <div className={largeCards ? "rounded-[2rem] bg-[#D9EEE8] p-6 sm:p-7 h-[420px] relative overflow-hidden flex flex-col items-center justify-center text-brand-dark" : "rounded-[2rem] bg-[#D9EEE8] p-6 sm:p-7 h-[370px] relative overflow-hidden flex flex-col items-center justify-center text-brand-dark"}>
              <svg
                viewBox="0 0 400 180"
                className="absolute inset-x-0 bottom-0 w-full h-44 text-brand-yellow pointer-events-none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 95 C30 55, 75 55, 100 85 C125 45, 175 45, 200 80 C225 45, 275 45, 300 85 C325 55, 370 55, 400 95 L400 180 L0 180 Z"
                  fill="currentColor"
                />
              </svg>

              <div className="relative z-10 bg-brand-dark text-white rounded-3xl px-8 py-6 shadow-2xl border border-brand-dark/10 flex items-center gap-5">
                <div>
                  <p className={largeCards ? "text-4xl sm:text-5xl font-extrabold text-brand-yellow tracking-tight leading-none" : "text-4xl sm:text-5xl font-extrabold text-brand-yellow tracking-tight leading-none"}>
                    20%
                  </p>
                  <p className={largeCards ? "mt-1.5 text-base font-semibold text-white/80" : "mt-1.5 text-sm font-semibold text-white/80"}>
                    Returns up to p.a.
                  </p>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-brand-yellow/15 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-6 h-6 text-brand-yellow" aria-hidden="true" />
                </div>
              </div>

              <div className={largeCards ? "relative z-10 mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-brand-dark text-sm font-bold shadow-sm" : "relative z-10 mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-brand-dark text-xs font-bold shadow-sm"}>
                Fixed-rate guaranteed yield · NGN &amp; USD
              </div>
            </div>

            <h3 className="mt-6 text-xl font-bold text-white tracking-tight">
              Competitive returns
            </h3>
            <p className="mt-2.5 text-xl text-white/70 leading-relaxed">
              Lock in predictable fixed-deposit returns up to 20% per annum in Naira and steady yields in Dollar, helping your capital grow faster.
            </p>
          </div>

          {/* Card 3: Minimum 500k, no maximum */}
          <div className="flex flex-col">
            <div className={largeCards ? "rounded-[2rem] bg-[#F5F1E4] pt-7 px-6 sm:px-7 pb-0 h-[420px] relative overflow-hidden flex flex-col justify-end text-brand-dark" : "rounded-[2rem] bg-[#F5F1E4] pt-7 px-6 sm:px-7 pb-0 h-[370px] relative overflow-hidden flex flex-col justify-end text-brand-dark"}>
              <div className="bg-white rounded-t-[1.75rem] border border-b-0 border-brand-dark/10 shadow-xl p-5 sm:p-6 flex flex-col">
                <div className="h-24 rounded-2xl bg-brand-dark relative overflow-hidden flex items-center justify-between px-5">
                  <SlashMark className="absolute -right-4 -bottom-4 w-32 text-white/10" />
                  <div className="relative z-10 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-brand-yellow text-brand-dark flex items-center justify-center shrink-0">
                      <Lock className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="text-white">
                      <p className={largeCards ? "text-sm font-semibold text-white/70" : "text-xs font-semibold text-white/70"}>Fixed Deposit</p>
                      <p className={largeCards ? "text-lg font-bold" : "text-sm font-bold"}>NGN &amp; USD</p>
                    </div>
                  </div>
                  <span className={largeCards ? "relative z-10 px-3 py-1 rounded-full bg-white/10 text-brand-yellow text-sm font-bold" : "relative z-10 px-3 py-1 rounded-full bg-white/10 text-brand-yellow text-xs font-bold"}>
                    No Max
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className={largeCards ? "inline-flex items-center gap-1 text-sm font-bold text-emerald-700" : "inline-flex items-center gap-1 text-xs font-bold text-emerald-700"}>
                    <BadgeCheck className="w-4 h-4" aria-hidden="true" /> Fixed Deposit Plan
                  </span>
                  <span className={largeCards ? "text-sm font-semibold text-gray-500" : "text-xs font-semibold text-gray-500"}>Min. ₦500,000</span>
                </div>

                <p className={largeCards ? "mt-2 text-xl font-extrabold text-brand-dark uppercase tracking-tight" : "mt-2 text-base font-extrabold text-brand-dark uppercase tracking-tight"}>
                  SWIFTBANQ FIXED DEPOSIT
                </p>
                <p className={largeCards ? "mt-1 text-sm text-gray-500 font-medium" : "mt-1 text-xs text-gray-500 font-medium"}>
                  Minimum ₦500,000 · No upper investment cap
                </p>

                <Link
                  href="/contact"
                  className={largeCards ? "mt-4 w-full py-3 rounded-xl bg-brand-dark text-brand-yellow font-bold text-base text-center hover:bg-brand-dark/90 transition-colors" : "mt-4 w-full py-3 rounded-xl bg-brand-dark text-brand-yellow font-bold text-sm text-center hover:bg-brand-dark/90 transition-colors"}
                >
                  Invest Now
                </Link>
              </div>
            </div>

            <h3 className="mt-6 text-xl font-bold text-white tracking-tight">
              From ₦500,000, no maximum
            </h3>
            <p className="mt-2.5 text-xl text-white/70 leading-relaxed">
              {largeCards ? 'Start from ₦500,000 and scale with no maximum limit. Professionally managed fixed deposits with clear upfront terms.' : 'Start from ₦500,000 and scale with no maximum limit, professionally managed fixed deposits with clear upfront terms.'}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-3">
          <Link href="/contact" className="px-6 py-3 rounded-full bg-brand-yellow text-brand-dark font-bold text-xl hover:bg-brand-yellow/90 transition-colors flex items-center justify-center gap-2">
            Start investing
            {largeCards ? (
              <span className="bg-brand-dark text-brand-yellow w-8 h-8 flex items-center justify-center rounded-full text-lg" aria-hidden="true">→</span>
            ) : (
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            )}
          </Link>
          <Link href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full bg-white text-brand-dark font-bold text-xl hover:bg-white/90 transition-colors flex items-center justify-center">
            {largeCards && (
              <span className="flex -space-x-3 mr-3" aria-hidden="true">
                {[
                  { src: '/images/face-1.jpg', alt: 'Portrait of a woman with short hair' },
                  { src: '/images/face-2.jpg', alt: 'Portrait of a woman in a patterned headwrap' },
                  { src: '/images/face-3.jpg', alt: 'Portrait of a smiling man' },
                ].map(({ src, alt }) => (
                  <Image key={src} src={src} alt={alt} width={40} height={40} className="h-10 w-10 rounded-full object-cover border-2 border-white" />
                ))}
              </span>
            )}
            Speak to an advisor
          </Link>
        </div>
      </div>
      {bottomSlot}
    </section>
  );
}
