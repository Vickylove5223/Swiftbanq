import { Metadata } from 'next';
import { DbSeeder } from '@/components/DbSeeder';
import { GuidesList } from '@/components/GuidesList';
import { PageHero } from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Guides & Resources',
  description: 'Expert guides on securing SME financing, asset loans, and digital lending in Nigeria.',
  alternates: {
    canonical: 'https://swiftbanq.com/guides',
  },
  openGraph: {
    title: 'Guides & Resources | SwiftBanq Credit Solutions',
    description: 'Expert guides on securing SME financing, asset loans, and digital lending in Nigeria.',
    url: 'https://swiftbanq.com/guides',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'SwiftBanq Credit Solutions guides and resources' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.jpg'],
  },
};

export default function GuidesPage() {
  return (
    <div className="w-full bg-white pb-24">
      <PageHero title="Guides & Resources" subtitle="Everything you need to navigate the financial landscape and scale your business." />
      <DbSeeder />
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16">

        <GuidesList />

      </div>
    </div>
  );
}
