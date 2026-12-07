import Image from 'next/image';
import { TAG_ICONS } from '@/components/ServiceIcons';

export interface HeroCard {
  image: string;
  imagePos?: string;
  termLabel: string;
  terms: number[];
  activeTerm: number;
  tags: { label: string; icon?: string; active?: boolean }[];
}

/** Service photo; with `showCard` the yellow option card sits on top, as on the homepage service cards. */
export function ServicePhotoCard({
  title,
  image,
  card,
  showCard = false,
  priority = false,
  className = '',
}: {
  title: string;
  image: string;
  card?: HeroCard;
  showCard?: boolean;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative flex min-h-[520px] lg:min-h-[640px] flex-col items-end justify-end overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem] bg-brand-dark ${className}`}>
      <Image
        src={card?.image ?? image}
        alt={title}
        fill
        priority={priority}
        quality={90}
        sizes="(min-width: 1024px) 1200px, 100vw"
        className="object-cover"
        style={{ objectPosition: card?.imagePos ?? '50% 50%' }}
      />
      {showCard && card && (
        <div className="relative z-[2] w-full max-w-[460px] pt-16 px-3 pb-6 sm:pr-6 sm:pb-6">
          <div className="rounded-[2.5rem] pt-4 px-3 pb-5 flex flex-col bg-brand-yellow text-left">
            <div className="bg-white/80 rounded-2xl px-5 py-3 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-0 sm:mb-6">
              <span className="text-lg font-semibold text-brand-dark">{card.termLabel}</span>
              <div className="flex items-center gap-1">
                {card.terms.map((m) => (
                  <span key={m} className={`px-3.5 py-2 rounded-full text-base font-bold transition-colors ${m === card.activeTerm ? 'bg-brand-dark text-brand-cream' : 'text-gray-400'}`}>{m}mo</span>
                ))}
              </div>
            </div>
            <div className="hidden sm:grid grid-cols-2 gap-2">
              {card.tags.map((tag) => (
                <span
                  key={tag.label}
                  className={`flex items-center gap-2 px-4 py-3 rounded-full text-base font-semibold leading-tight border transition-colors ${tag.active ? 'bg-white border-gray-800 text-brand-dark' : 'bg-white border-gray-200 text-gray-600'}`}
                >
                  {tag.active && (
                    <svg className="w-4 h-4 shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                  {!tag.active && tag.icon && TAG_ICONS[tag.icon]?.({ className: 'h-7 w-7 shrink-0' })}
                  {tag.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
