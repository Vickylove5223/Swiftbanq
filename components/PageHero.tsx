import type { ReactNode } from 'react';

/** Homepage-style green hero card used at the top of inner pages. */
export function PageHero({
  title,
  subtitle,
  children,
  compact = false,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <section className="bg-white pt-0 pb-3 sm:pb-4">
      <div className="max-w-[1600px] mx-auto px-3 sm:px-4 lg:px-5">
        <div
          className={`rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] bg-[#07302f] px-4 sm:px-6 lg:px-10 ${
            compact ? 'py-12 sm:py-16 lg:py-20' : 'py-16 sm:py-20 lg:py-28'
          }`}
        >
          <div className="flex flex-col items-center text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold text-white tracking-tight leading-[1.04] max-w-4xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-4 text-xl sm:text-2xl lg:text-3xl text-white/90 font-medium leading-snug max-w-3xl">
                {subtitle}
              </p>
            )}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
