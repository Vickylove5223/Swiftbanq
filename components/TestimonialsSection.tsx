import Image from 'next/image';
import { Check, Quote, Star } from 'lucide-react';

const testimonials = [
  {
    title: 'Secured capital seamlessly',
    quote: "SwiftBanq's asset loan helped us buy the equipment our business operation needed, and we repay comfortably over time.",
    name: 'Chinedu K.',
    avatar: '/images/face-3.jpg',
    role: 'Asset Financing Client',
  },
  {
    title: 'Perfectly structured payments',
    quote: 'Acquiring our new delivery fleet was a breeze. Their asset financing structured our payments perfectly to match our monthly revenue.',
    name: 'Nkechi A.',
    avatar: '/images/face-2.jpg',
    role: 'Asset Financing Client',
  },
  {
    title: 'Incredibly seamless process',
    quote: 'The digital lending process is incredibly seamless. I got a loan disbursed directly to my account within minutes for a personal emergency.',
    name: 'Adebayo O.',
    avatar: '/images/face-4.jpg',
    role: 'Digital Lending Client',
  },
  {
    title: 'Highly competitive returns',
    quote: "With their structured investment, my company's idle funds are now yielding highly competitive returns safely and securely.",
    name: 'Fatima K.',
    avatar: '/images/face-1.jpg',
    role: 'Fixed Deposit Investor',
  },
];

export function TestimonialsSection({
  maxWidthClass = 'max-w-7xl',
  headingClass = 'text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight leading-[1.1] max-w-3xl',
  subtextClass = 'text-lg md:text-xl text-gray-600 max-w-md',
  variant = 'columns',
}: { maxWidthClass?: string; headingClass?: string; subtextClass?: string; variant?: 'columns' | 'cards' } = {}) {
  return (
    <section className="py-16 md:py-24 bg-transparent overflow-hidden">
      <div className={`${maxWidthClass} mx-auto px-4 sm:px-6 lg:px-8`}>

        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 md:mb-16">
          <div>
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase mb-6">
              Client stories
            </div>
            <h2 className={`${headingClass} text-brand-dark`}>
              Hear what our clients are saying
            </h2>
          </div>
          <p className={subtextClass}>
            Businesses and individuals across Nigeria use SwiftBanq to fund what comes next.
          </p>
        </div>

        {variant === 'cards' ? (
          /* Bento: alternating dark / yellow / white / grey cards with big quotes */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
            {testimonials.map((t, i) => {
              const theme = [
                { card: 'bg-white border border-gray-200 text-brand-dark lg:col-span-7', quote: 'text-brand-dark', chip: 'bg-brand-gray text-brand-dark', role: 'text-gray-500', avatar: 'bg-brand-dark text-brand-yellow', mark: 'text-brand-dark', rule: 'border-gray-200' },
                { card: 'bg-brand-yellow text-brand-dark lg:col-span-5', quote: 'text-brand-dark', chip: 'bg-brand-dark/10 text-brand-dark', role: 'text-brand-dark/70', avatar: 'bg-brand-dark text-brand-yellow', mark: 'text-brand-dark', rule: 'border-brand-dark/20' },
                { card: 'bg-white border border-gray-200 text-brand-dark lg:col-span-5', quote: 'text-brand-dark', chip: 'bg-brand-gray text-brand-dark', role: 'text-gray-500', avatar: 'bg-brand-dark text-brand-yellow', mark: 'text-brand-yellow', rule: 'border-gray-200' },
                { card: 'bg-brand-gray text-brand-dark lg:col-span-7', quote: 'text-brand-dark', chip: 'bg-white text-brand-dark', role: 'text-gray-500', avatar: 'bg-brand-dark text-brand-yellow', mark: 'text-brand-dark', rule: 'border-gray-300' },
              ][i % 4];
              const big = i === 0 || i === 3;
              return (
                <figure key={t.name} className={`flex flex-col rounded-[2rem] p-7 lg:p-10 min-h-[340px] ${theme.card}`}>
                  <div className="flex items-center justify-between mb-8">
                    <Quote className={`h-12 w-12 fill-current ${theme.mark}`} aria-hidden="true" />
                    <span className={`rounded-full px-4 py-1.5 text-sm font-semibold ${theme.chip}`}>{t.title}</span>
                  </div>

                  <blockquote className={`font-heading font-semibold tracking-tight leading-snug mb-10 ${theme.quote} ${big ? 'text-2xl lg:text-[1.75rem]' : 'text-xl lg:text-2xl'}`}>
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  {/* Mobile: stars sit directly below the testimonial text */}
                  <div className="flex sm:hidden items-center gap-0.5 -mt-4 mb-8" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className="w-5 h-5 text-amber-500 fill-amber-500" aria-hidden="true" />
                    ))}
                  </div>

                  <figcaption className={`mt-auto flex items-center justify-between gap-4 border-t pt-6 ${theme.rule}`}>
                    <div className="flex items-center gap-4 min-w-0">
                      {(t as { avatar?: string }).avatar ? (
                        <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-gray-200">
                          <Image src={(t as { avatar?: string }).avatar!} alt={t.name} fill sizes="56px" className="object-cover" style={{ objectPosition: '50% 25%' }} />
                        </span>
                      ) : (
                        <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-bold ${theme.avatar}`} aria-hidden="true">
                          {t.name.charAt(0)}
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="inline-flex items-center gap-1.5 text-lg font-bold">
                          {t.name}
                          <Check className="w-4 h-4 text-green-500" strokeWidth={3} aria-hidden="true" />
                        </p>
                        <p className={`text-base ${theme.role}`}>{t.role}</p>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-0.5 shrink-0" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, k) => (
                        <Star key={k} className="w-4 h-4 text-amber-500 fill-amber-500" aria-hidden="true" />
                      ))}
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col justify-between">
              <div>
                {/* 5-star rating */}
                <div className="flex items-center gap-1 mb-5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 text-amber-500 fill-amber-500"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Italic review title */}
                <h3 className="text-xl md:text-2xl font-heading font-medium italic text-brand-dark tracking-tight leading-snug mb-3.5">
                  {t.title}
                </h3>

                {/* Quote body */}
                <blockquote className="text-base text-gray-600 leading-relaxed mb-6">
                  {t.quote}
                </blockquote>
              </div>

              {/* Author + verified checkmark + customer label */}
              <figcaption className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                <span className="font-semibold text-brand-dark inline-flex items-center gap-1">
                  {t.name}
                  <Check className="w-3.5 h-3.5 text-brand-dark" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span className="text-gray-400 italic">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        )}

      </div>
    </section>
  );
}
