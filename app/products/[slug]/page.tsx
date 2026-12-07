import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { services, heroCards, serviceOverviews, serviceCalculators } from '@/lib/services';
import { ServiceCalculator } from '@/components/ServiceCalculator';
import { ServiceOverview } from '@/components/ServiceOverview';
import { ServiceHero } from '@/components/ServiceHero';
import { ServiceBenefits } from '@/components/ServiceBenefits';
import { ServiceHowItWorks } from '@/components/ServiceHowItWorks';
import { ServiceTestimonials } from '@/components/ServiceTestimonials';
import { ServiceFAQ } from '@/components/ServiceFAQ';

import { ApplyNowButton } from '@/components/ApplyNowButton';

// Generate static params for all services so they are built at build time
export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: 'Service Not Found', robots: { index: false } };

  const url = `https://swiftbanq.com/products/${service.slug}`;
  const image = service.heroImage.startsWith('http') ? service.heroImage : '/og-image.jpg';
  return {
    title: service.heroTitle,
    description: service.heroSubtitle,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      title: `${service.heroTitle} | SwiftBanq Credit Solutions`,
      description: service.heroSubtitle,
      url,
      images: [{ url: image, width: 1200, height: 630, alt: service.heroTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.heroTitle} | SwiftBanq Credit Solutions`,
      description: service.heroSubtitle,
      images: [image],
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const pageUrl = `https://swiftbanq.com/products/${service.slug}`;
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'FinancialProduct',
      name: service.heroTitle,
      description: service.heroSubtitle,
      url: pageUrl,
      provider: { '@id': 'https://swiftbanq.com/#organization' },
      areaServed: { '@type': 'Country', name: 'Nigeria' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  return (
    <main className="w-full bg-white">
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: service.heroTitle }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ServiceHero
        title={service.heroTitle}
        subtitle={service.heroSubtitle}
        image={service.heroImage}
        card={heroCards[service.slug]}
      />

      <ServiceCalculator content={serviceCalculators[service.slug]} />

      <ServiceOverview content={serviceOverviews[service.slug] && { ...serviceOverviews[service.slug], title: service.subServicesTitle ?? serviceOverviews[service.slug].title }} subServices={service.subServices} label={service.slug === 'investments' ? 'Investments we offer' : 'Loans we give'} />

      <ServiceHowItWorks 
        image={service.heroImage}
        steps={service.howItWorks}
        title={service.title}
        howItWorksTitle={service.howItWorksTitle}
      />

      <ServiceBenefits 
        title={service.title}
        benefits={service.benefits}
        image={service.heroImage}
        imageTitle={service.heroTitle}
        card={heroCards[service.slug]}
      />

      <ServiceTestimonials 
        testimonials={service.testimonials}
      />

      <ServiceFAQ 
        faqs={service.faqs}
      />

    </main>
  );
}
