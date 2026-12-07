'use client';

import Link from 'next/link';
import { ApplyNowButton } from '@/components/ApplyNowButton';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

/** Pre-footer CTA buttons, shared by every page. Same size as the hero CTAs. */
export function FooterCtaButtons({ whatsappHref }: { whatsappHref: string }) {
  return (
    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
      <ApplyNowButton
        variant="dark"
        iconClassName="w-8 h-8 text-lg"
        className="px-10 py-4 rounded-full bg-brand-yellow text-brand-dark font-bold hover:bg-brand-yellow/90 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto text-lg group"
      />
      <Link
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="px-8 py-4 rounded-full border border-white/40 text-white font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2.5 w-full sm:w-auto text-lg"
      >
        <WhatsAppIcon className="w-6 h-6" />
        Talk To Support
      </Link>
    </div>
  );
}
