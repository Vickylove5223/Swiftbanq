import Link from 'next/link';
import { SERVICE_ICONS } from '@/components/ServiceIcons';
import { ServicePhotoCard, type HeroCard } from '@/components/ServicePhotoCard';
import { ApplyNowButton } from '@/components/ApplyNowButton';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

interface ServiceHeroProps {
  title: string;
  subtitle: string;
  image: string;
  card?: HeroCard;
}

const WHATSAPP =
  'https://wa.me/2347086429380?text=Hi%20Swiftbanq!%20I%27d%20like%20to%20speak%20with%20your%20sales%20team%20about%20your%20financial%20services.%20Could%20you%20please%20assist%20me%3F';

const trust = [
  { icon: SERVICE_ICONS.speed, title: 'Fast approval', body: 'Decisions within 24 hours.' },
  { icon: SERVICE_ICONS.secure, title: 'Secure process', body: 'Your data and documents stay protected.' },
  { icon: SERVICE_ICONS.flexible, title: 'Flexible terms', body: 'Structured around your cash flow.' },
];

export function ServiceHero({ title, subtitle, image, card }: ServiceHeroProps) {
  return (
    <>
      <section className="bg-white pt-0 pb-3 sm:pb-4">
        <div className="max-w-[1600px] mx-auto px-3 sm:px-4 lg:px-5">
          <div className="relative isolate overflow-hidden rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] bg-[#07302f] px-4 sm:px-6 lg:px-10 pt-14 sm:pt-16 lg:pt-20 pb-4 sm:pb-6 lg:pb-8">
            <div className="flex flex-col items-center text-center">
              <h1 className="text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold text-white tracking-tight leading-[1.04] max-w-4xl">
                {title}
              </h1>
              <p className="mt-4 text-xl sm:text-2xl lg:text-3xl text-white/90 font-medium leading-snug max-w-3xl">
                {subtitle}
              </p>
              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <ApplyNowButton
                  variant="dark"
                  iconClassName="w-8 h-8 text-lg"
                  className="px-10 py-4 rounded-full bg-brand-yellow text-brand-dark font-bold hover:bg-brand-yellow/90 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto text-lg group"
                />
                <Link
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-full border border-white/40 text-white font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2.5 w-full sm:w-auto text-lg"
                >
                  <WhatsAppIcon className="w-6 h-6" /> Talk To Support
                </Link>
              </div>
            </div>

            <ServicePhotoCard title={title} image={image} card={card} showCard priority className="mt-12 lg:mt-14" />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-white pt-12 md:pt-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 overflow-hidden rounded-3xl border border-gray-300">
            {trust.map((t, i) => (
              <div key={t.title} className={`flex items-center gap-5 p-6 lg:p-8 border-gray-300 ${i > 0 ? 'border-t md:border-t-0 md:border-l' : ''}`}>
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-gray" aria-hidden="true">
                  <t.icon className="h-11 w-11" />
                </span>
                <div>
                  <h3 className="text-2xl font-extrabold text-brand-dark tracking-tight leading-snug">{t.title}</h3>
                  <p className="mt-1 text-lg text-gray-600 font-medium leading-snug">{t.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
