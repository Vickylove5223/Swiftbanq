import React from 'react';
import {
  DocumentIllustration,
  PercentIllustration,
  ReceiptIllustration,
  StopwatchIllustration,
} from '@/components/ServiceIcons';
import { ServicePhotoCard, type HeroCard } from '@/components/ServicePhotoCard';

interface Benefit {
  icon: React.ElementType;
  title: string;
  description: string;
}

interface ServiceBenefitsProps {
  title: string;
  benefits: Benefit[];
  image: string;
  imageTitle: string;
  card?: HeroCard;
}

/** Pick the homepage illustration that best matches a benefit's wording. */
function illustrationFor(b: Benefit, index: number) {
  const t = `${b.title} ${b.description}`.toLowerCase();
  if (/rate|return|interest|yield|price/.test(t)) return PercentIllustration;
  if (/paper|document|apply online|protocol/.test(t)) return DocumentIllustration;
  if (/hour|fast|quick|speed|turnaround|instant|same-day/.test(t)) return StopwatchIllustration;
  if (/fee|charge|transparent|hidden|upfront|clear/.test(t)) return ReceiptIllustration;
  return [PercentIllustration, DocumentIllustration, StopwatchIllustration, ReceiptIllustration][index % 4];
}

export function ServiceBenefits({ benefits, image, imageTitle, card }: ServiceBenefitsProps) {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase">
          Why SwiftBanq
        </div>
        <p className="mt-6 text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold text-brand-dark tracking-tight leading-[1.04]">
          Why people keep choosing us.
        </p>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
        <div className="overflow-hidden rounded-3xl border border-gray-300 flex flex-col">
          {benefits.map((benefit, i) => {
            const Icon = illustrationFor(benefit, i);
            return (
              <div
                key={benefit.title}
                className={`flex flex-1 items-center gap-6 border-gray-300 p-6 lg:p-8 ${i > 0 ? 'border-t' : ''}`}
              >
                <Icon className="h-[72px] w-[72px] shrink-0" />
                <div>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-brand-dark tracking-tight leading-snug">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-lg md:text-xl text-gray-600 font-medium leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
          <ServicePhotoCard title={imageTitle} image={image} card={card} className="h-full" />
        </div>
      </div>
    </section>
  );
}
