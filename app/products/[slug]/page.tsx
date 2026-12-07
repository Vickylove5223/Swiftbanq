import { notFound } from 'next/navigation';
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

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: 'Service Not Found' };
  
  return {
    title: `${service.heroTitle} | SwiftBanq Services`,
    description: service.heroSubtitle,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="w-full bg-white">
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
