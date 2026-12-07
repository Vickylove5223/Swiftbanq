import Image from 'next/image';
import { Check, Quote, Star } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

interface ServiceTestimonialsProps {
  testimonials: Testimonial[];
}

// Face photos by gender; each page cycles through them so no face repeats on one page.
const FACES = { f: ['/images/face-1.jpg', '/images/face-2.jpg'], m: ['/images/face-3.jpg', '/images/face-4.jpg'] };
const FEMALE = new Set(['chinwe', 'olamide', 'sarah', 'fatima', 'bisola', 'ngozi', 'aisha']);

/** "Olamide Peters" -> "Olamide P." (drops "(R)" and keeps a leading "Dr."). */
function shortName(full: string) {
  const parts = full.replace(/\(R\)/g, '').split(/\s+/).filter(Boolean);
  if (parts.length < 2) return full;
  const last = parts[parts.length - 1];
  return `${parts.slice(0, -1).join(' ')} ${last.charAt(0)}.`;
}

function isFemale(full: string) {
  const first = full.replace(/^Dr\.\s*/, '').trim().split(/\s+/)[0].toLowerCase();
  return FEMALE.has(first);
}

/** Role without the organisation, e.g. "CEO, Ade Ventures" -> "CEO". */
const shortRole = (role: string) => role.split(',')[0].trim();

// Same bento themes as the homepage testimonials
const themes = [
  { card: 'bg-white border border-gray-200 text-brand-dark lg:col-span-7', chip: 'bg-brand-gray text-brand-dark', role: 'text-gray-500', avatar: 'bg-brand-dark text-brand-yellow', mark: 'text-brand-dark', rule: 'border-gray-200' },
  { card: 'bg-brand-yellow text-brand-dark lg:col-span-5', chip: 'bg-brand-dark/10 text-brand-dark', role: 'text-brand-dark/70', avatar: 'bg-brand-dark text-brand-yellow', mark: 'text-brand-dark', rule: 'border-brand-dark/20' },
  { card: 'bg-white border border-gray-200 text-brand-dark lg:col-span-5', chip: 'bg-brand-gray text-brand-dark', role: 'text-gray-500', avatar: 'bg-brand-dark text-brand-yellow', mark: 'text-brand-yellow', rule: 'border-gray-200' },
  { card: 'bg-brand-gray text-brand-dark lg:col-span-7', chip: 'bg-white text-brand-dark', role: 'text-gray-500', avatar: 'bg-brand-dark text-brand-yellow', mark: 'text-brand-dark', rule: 'border-gray-300' },
];

export function ServiceTestimonials({ testimonials }: ServiceTestimonialsProps) {
  const items = testimonials.slice(0, 4);
  if (items.length === 0) return null;
  const used = { f: 0, m: 0 };
  const avatars = items.map((t) => {
    const g = isFemale(t.author) ? 'f' : 'm';
    return FACES[g][used[g]++ % FACES[g].length];
  });

  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 md:mb-16">
          <div>
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase mb-6">
              Client stories
            </div>
            <h2 className="text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold tracking-tight leading-[1.04] text-brand-dark max-w-3xl">
              Hear what our clients are saying
            </h2>
          </div>
          <p className="text-xl sm:text-2xl text-gray-600 font-medium leading-snug max-w-md">
            Businesses and individuals across Nigeria use SwiftBanq to fund what comes next.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {items.map((t, i) => {
            const theme = themes[i % 4];
            const big = i === 0 || i === 3;
            return (
              <figure key={t.author} className={`flex flex-col rounded-[2rem] p-7 lg:p-10 min-h-[340px] ${theme.card} ${items.length === 3 && i === 2 ? 'lg:!col-span-12' : ''}`}>
                <div className="flex items-center justify-between mb-8">
                  <Quote className={`h-12 w-12 fill-current ${theme.mark}`} aria-hidden="true" />
                  <span className={`rounded-full px-4 py-1.5 text-sm font-semibold ${theme.chip}`}>Verified client</span>
                </div>

                <blockquote className={`font-heading font-semibold tracking-tight leading-snug mb-10 text-brand-dark ${big ? 'text-2xl lg:text-[1.75rem]' : 'text-xl lg:text-2xl'}`}>
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                <figcaption className={`mt-auto flex items-center justify-between gap-4 border-t pt-6 ${theme.rule}`}>
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-gray-200">
                      <Image src={avatars[i]} alt={shortName(t.author)} fill sizes="56px" className="object-cover" style={{ objectPosition: '50% 25%' }} />
                    </span>
                    <div className="min-w-0">
                      <p className="inline-flex items-center gap-1.5 text-lg font-bold">
                        {shortName(t.author)}
                        <Check className="w-4 h-4 text-green-500" strokeWidth={3} aria-hidden="true" />
                      </p>
                      <p className={`text-base ${theme.role}`}>{shortRole(t.role)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 shrink-0" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className="w-4 h-4 text-amber-500 fill-amber-500" aria-hidden="true" />
                    ))}
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
