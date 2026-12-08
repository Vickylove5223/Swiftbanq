import Image from 'next/image';

/** Founder message card, shared by the homepage and the About page. */
export function CeoSection() {
  return (
    <section className="pt-4 md:pt-6 pb-16 md:pb-24 bg-transparent overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top: headline */}
        <div className="mb-16 lg:mb-20 text-center flex flex-col items-center">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase mb-6">
            Leadership
          </div>
          <h2 className="text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold tracking-tight leading-[1.04] text-brand-dark">
            A message from <span className="font-light italic">our CEO</span>
          </h2>
        </div>

        {/* Card stack */}
        {/* Mobile: simple column card. Desktop: stacked card effect */}
        <div className="relative h-auto lg:h-[560px]">
          {/* Decorative back cards, hidden on mobile */}
          <div className="hidden lg:block absolute inset-y-3 right-[1%] w-[68%] bg-brand-yellow rounded-[2.5rem] transform -rotate-[0.5deg] z-[1]" />

          {/* Front card */}
          <div className="relative lg:absolute lg:inset-0 lg:right-[5%] bg-brand-dark rounded-[2.5rem] overflow-hidden flex flex-col sm:flex-row z-[2]">

            {/* Image */}
            <div className="w-full sm:w-[38%] relative shrink-0 aspect-[771/1080] sm:aspect-auto sm:h-auto">
              <Image
                src="/images/ceo.jpeg"
                alt="Olawale Osundele, Founder & CEO, SwiftBanq"
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Name + title + quote */}
            <div className="flex-1 p-8 lg:p-12 flex flex-col justify-center">
              <h3 className="text-3xl lg:text-[3.5rem] font-heading font-bold text-white leading-[1.05] mb-1">
                Olawale Osundele
              </h3>
              <p className="text-white/60 font-semibold text-lg lg:text-xl mb-6">CEO of SwiftBanq</p>
              <p className="text-white font-medium text-xl lg:text-2xl leading-relaxed">
                &ldquo;At SWIFTBANQ, we are accelerating access to capital with bold solutions that empower businesses and individuals to thrive. Our commitment is clear - fast, transparent and responsible lending that fuels opportunity. The market is evolving and so we are. Together, we will unlock new horizons in finance and growth.&rdquo;
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
