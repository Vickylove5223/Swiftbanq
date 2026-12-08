import type { Metadata } from 'next';
import Link from 'next/link';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { CeoSection } from '@/components/CeoSection';
import { TAG_ICONS, ReceiptIllustration, PercentIllustration, DocumentIllustration, StopwatchIllustration } from '@/components/ServiceIcons';
import Image from 'next/image';
import { FAQSection } from '@/components/FAQSection';
import { ApplyNowButton } from '@/components/ApplyNowButton';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { WhoWeServe } from '@/components/home3/WhoWeServe';
import { InvestmentsSection } from '@/components/InvestmentsSection';
import { ComparisonSection } from '@/components/ComparisonSection';
import { StepsAccordion } from '@/components/home2/StepsAccordion';
export const metadata: Metadata = {
  alternates: {
    canonical: 'https://swiftbanq.com',
  },
};

const extraFaqs = [
  {
    question: 'How do I apply for a loan?',
    answer: 'Apply online in minutes. Tell us what you need and upload basic documents through our secure portal, and a credit analyst will review your application and structure terms around your cash flow.',
  },
  {
    question: 'How long does approval take?',
    answer: 'You get a decision within 24 hours, and funds follow soon after your documents are verified.',
  },
  {
    question: 'What are your fixed deposit options?',
    answer: 'You can invest in fixed deposits in Naira or Dollar from ₦10,000 with no maximum limit. Naira deposits offer returns of up to 20% p.a., with fixed tenures of 90, 180 and 365 days.',
  },
  {
    question: 'Are there any hidden fees?',
    answer: 'No. Every rate, tenure and fee is stated clearly and upfront, well before you commit.',
  },
];

// FAQ structured data, mirrors the questions in FAQSection component
const schemaFAQ = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is SwiftBanq?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'SwiftBanq is a duly Licensed money lending institution operating under the regulatory framework of the Lagos State Money Lenders Law. We provide comprehensive financial solutions including Asset Financing, Digital Lending, and Investment.',
      },
    },
    {
      '@type': 'Question',
      name: 'What type of loans do you offer?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We offer a diverse range of loan products including Local Purchase Orders (LPO), Invoice Discounting Facility (IDF), Bridge Finance, Contract Finance, Vehicle Financing, Office/Household Equipment Loans, and Digital Lending for salary earners.',
      },
    },
    {
      '@type': 'Question',
      name: 'How fast is the loan disbursement process?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Our digital lending platform and streamlined processes allow for rapid assessment. Once your application is approved and all documentation is verified, disbursement is done instantly.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does SwiftBanq protect my data and assets?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We employ industry-standard encryption, regulatory compliance measures, and strict data privacy protocols to ensure your information and financial transactions are always secure.',
      },
    },
    ...extraFaqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  ],
};



export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQ) }}
      />
      <div className="w-full">
      {/* Hero Section: Creditstar-style: rounded full-width photo card, centred white headline + CTA */}
      <section className="bg-white pt-0 pb-3 sm:pb-4">
        <div className="max-w-[1600px] mx-auto px-3 sm:px-4 lg:px-5">
        <div className="relative isolate overflow-hidden rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] bg-[#07302f] min-h-[700px] sm:min-h-[760px] lg:min-h-[800px]">
          {/* Photo sits at the bottom at its natural size; edges fade into the matching dark-green card */}
          <Image
            src="/images/hero-brand-african-team.webp"
            alt="SwiftBanq clients celebrating"
            width={1024}
            height={1024}
            priority
            sizes="(min-width: 1000px) 1000px, 100vw"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 -z-10 w-full max-w-[1000px] h-auto max-lg:max-w-none max-lg:w-[170%] [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]"
          />
          <div className="relative flex flex-col items-center text-center px-5 pt-14 sm:pt-16 lg:pt-0 lg:min-h-[540px] lg:justify-center">
            <h1 className="text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold text-white tracking-tight leading-[1.04] max-w-4xl">
              Borrow and Invest Wisely with Us.
            </h1>
            <p className="mt-4 text-xl sm:text-2xl lg:text-3xl text-white/90 font-medium">
              Asset financing, personal loans and investments, all in one place.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <ApplyNowButton variant="dark" iconClassName="w-8 h-8 text-lg" className="px-10 py-4 rounded-full bg-brand-yellow text-brand-dark font-bold hover:bg-brand-yellow/90 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto text-lg group" />
              <Link href="https://wa.me/2347086429380?text=Hi%20Swiftbanq!%20I%27d%20like%20to%20speak%20with%20your%20sales%20team%20about%20your%20financial%20services.%20Could%20you%20please%20assist%20me%3F" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full border border-white/40 text-white font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2.5 text-lg">
                <WhatsAppIcon className="w-6 h-6" /> Talk To Us
              </Link>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Stats / Why SwiftBanq Section (from Homepage 2) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <div>
              <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase">
                Why SwiftBanq
              </div>
              <p className="mt-6 text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold text-brand-dark tracking-tight leading-[1.04]">
                Not everyone gets the financial support they need in Nigeria. But with us you will.
              </p>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            <WhoWeServe />

            <div className="overflow-hidden rounded-3xl border border-gray-300 flex flex-col">
            {[
              {
                icon: ReceiptIllustration,
                title: 'No hidden fees',
                description: 'Every rate, tenure and fee is stated clearly and upfront, well before you commit.',
              },
              {
                icon: PercentIllustration,
                title: 'Fair rates',
                description: 'Smart, transparent rates built to support your growth and cash flow.',
              },
              {
                icon: DocumentIllustration,
                title: 'Less paperwork',
                description: 'Apply online in minutes with basic documents and no red tape.',
              },
              {
                icon: StopwatchIllustration,
                title: 'Fast decisions',
                description: 'Get your decision within 24 hours and funds soon after verification.',
              },
            ].map((item, i) => (
                <div
                  key={item.title}
                  className={`flex flex-1 items-center gap-6 border-gray-300 p-6 lg:p-8 ${i > 0 ? 'border-t' : ''}`}
                >
                  <item.icon className="h-[72px] w-[72px] shrink-0" />
                  <div>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-brand-dark tracking-tight leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-lg md:text-xl text-gray-600 font-medium leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Header */}
      <section id="services" className="pt-12 pb-4 md:pt-16 md:pb-6 bg-transparent">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left sm:text-center max-w-5xl mx-auto">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase mb-6">
              Our Services
            </div>
            <h2 className="text-5xl sm:text-6xl lg:text-6xl font-heading font-extrabold tracking-tight leading-[1.04] text-brand-dark max-w-full mx-auto">
              Introducing SwiftBanq Loans
            </h2>
          </div>
        </div>
      </section>

      {/* Service Listings (all 6 services matching Homepage 2 in Homepage 1's card-mockup style) */}
      {[
        {
          title: 'Personal loans tailored to your needs',
          description: 'SwiftBanq offers personal loans for salary earners and professionals to cover emergencies, rent and other plans. Apply online, get a fast decision and repay over flexible terms that fit your income.',
          image: '/images/svc-personal-professional.jpg',
          imagePos: '20% 20%',
          imageAlt: 'Corporate professional working on a laptop | SwiftBanq personal loans',
          termLabel: 'Repayment',
          terms: [3, 6, 12],
          activeTerm: 6,
          tags: [
            { label: 'Personal Loans', active: true },
            { label: 'Salary Advance', icon: 'salary' },
            { label: 'Asset Financing', icon: 'capital' },
            { label: 'Asset-Backed Loan', icon: 'equipment' },
          ],
          highlights: ['Quick disbursement', 'Competitive rates'],
          href: '/services/personal-loans',
        },
        {
          title: 'LPO financing to fulfill supply orders fast',
          description: 'SwiftBanq finances your Local Purchase Order for your supply so you can fulfill verified corporate, government, or oil & gas orders and grow.',
          image: '/images/svc-lpo.jpg',
          imageAlt: 'Shipping containers and trucks at a freight yard | SwiftBanq LPO financing',
          termLabel: 'Repayment',
          terms: [3, 6, 12],
          activeTerm: 6,
          tags: [
            { label: 'Corporate LPOs', active: true },
            { label: 'Government LPOs', icon: 'govt' },
            { label: 'Oil & Gas LPOs', icon: 'oil' },
            { label: 'FMCG LPOs', icon: 'supply' },
          ],
          highlights: ['Direct vendor settlement', 'Low interest rates'],
          href: '/services/lpo-financing',
        },
        {
          title: 'Contract & Bridge financing to keep projects moving',
          description: 'We offer contract and bridge financing to help you execute active jobs or keep operations running smoothly while you wait for funds.',
          image: '/images/svc-contract.jpg',
          imageAlt: 'Site engineers reviewing a project on a tablet | SwiftBanq contract and bridge financing',
          termLabel: 'Bridge Term',
          terms: [6, 12, 18],
          activeTerm: 12,
          tags: [
            { label: 'Contract Finance', active: true },
            { label: 'Bridge Finance', icon: 'bridge' },
            { label: 'Project Execution', icon: 'project' },
          ],
          highlights: ['24-hour evaluation', 'Flexible repayment'],
          href: '/services/contract-bridge',
        },
        {
          title: 'Asset financing to scale your business',
          description: 'SwiftBanq funds your purchase of large assets such as vehicles, machinery, equipment and buildings, so your business can scale and operate efficiently. Spread the cost over flexible payment schedules that match your cash flow.',
          image: '/images/svc-asset-fleet.jpg',
          imagePos: '50% 30%',
          imageAlt: 'Business owner and team in front of a fleet of work trucks | SwiftBanq vehicle and equipment financing',
          termLabel: 'Business Term',
          terms: [12, 24, 36],
          activeTerm: 24,
          tags: [
            { label: 'Machinery', active: true },
            { label: 'Vehicle Acquisition', icon: 'vehicle' },
            { label: 'Equipment Acquisition', icon: 'equipment' },
            { label: 'Medical Equipment', icon: 'medical' },
          ],
          highlights: ['No heavy collateral', 'Custom payment schedules'],
          href: '/services/asset-financing',
        },
        {
          title: 'Invoice & Receivables discounting',
          description: 'SwiftBanq turns your unpaid invoices and receivables into immediate cash, so you do not have to wait 30, 60 or 90 days to be paid. Keep your operations running, pay suppliers on time and take on new work with confidence.',
          image: '/images/svc-invoice-2.jpg',
          imageAlt: 'Reviewing invoices with a laptop and calculator | SwiftBanq invoice and receivables discounting',
          termLabel: 'Short term',
          terms: [3, 6, 9],
          activeTerm: 6,
          tags: [
            { label: 'Corporate Invoices', active: true },
            { label: 'Government Invoices', icon: 'govt' },
            { label: 'FMCG Invoices', icon: 'supply' },
          ],
          highlights: ['Same-day funding', 'Instalment repayment'],
          href: '/services/invoice-discounting',
        },
      ].map((service, idx) => (
        <section key={service.title} className="relative py-6 md:py-8 bg-transparent overflow-hidden">
          {/* Connector lines joining this card to the previous / next card */}
          {(['left-[25%]', 'left-[75%]'] as const).map((pos) => (
            <div key={pos}>
              {idx > 0 && (
                <div className={`absolute top-0 z-10 ${pos} -translate-x-1/2 h-6 md:h-8 w-px bg-gray-300`} aria-hidden="true">
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 h-2 w-2 rounded-full bg-gray-300" />
                </div>
              )}
              {idx < 4 && (
                <div className={`absolute bottom-0 z-10 ${pos} -translate-x-1/2 h-6 md:h-8 w-px bg-gray-300`} aria-hidden="true">
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-gray-300" />
                </div>
              )}
            </div>
          ))}
          {/* Connector lines joining this card to the previous / next card */}
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative isolate">
            {/* Slack card peeking out from behind, visible only along the top edge */}
            <div className="absolute -top-4 inset-x-8 h-full -z-10 rounded-[3rem] border border-gray-300 bg-white" aria-hidden="true" />
            <div className={`flex flex-col-reverse ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-stretch gap-14 lg:gap-24 rounded-[3rem] border border-gray-300 bg-white p-4 pt-10 sm:p-6 lg:p-8`}>

              {/* UI Card mockup */}
              <div className="w-full lg:w-1/2 flex flex-col items-end justify-end relative rounded-[2.5rem] overflow-hidden min-h-[520px] lg:min-h-[680px]">
                <Image src={service.image} alt={service.imageAlt} fill quality={90} sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" style={{ objectPosition: (service as { imagePos?: string }).imagePos ?? '50% 50%' }} />
                <div className="relative z-[2] w-full max-w-[460px] pt-16 px-3 pb-6">
                  <div className="rounded-[2.5rem] pt-4 px-3 pb-5 flex flex-col bg-brand-yellow">
                    {/* Loan term */}
                    <div className="bg-white/80 rounded-2xl px-5 py-3 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-0 sm:mb-6">
                      <span className="text-lg font-semibold text-brand-dark">{service.termLabel}</span>
                      <div className="flex items-center gap-1">
                        {service.terms.map((m) => (
                          <span key={m} className={`px-3.5 py-2 rounded-full text-base font-bold transition-colors ${m === service.activeTerm ? 'bg-brand-dark text-brand-cream' : 'text-gray-400'}`}>{m}mo</span>
                        ))}
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="hidden sm:grid grid-cols-2 gap-2">
                      {service.tags.map((tag) => (
                        <span key={tag.label} className={`flex items-center gap-2 px-4 py-3 rounded-full text-base font-semibold leading-tight border transition-colors ${tag.active ? 'bg-white border-gray-800 text-brand-dark' : 'bg-white border-gray-200 text-gray-500'}`}>
                          {tag.active && <svg className="w-4 h-4 shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>}
                          {!tag.active && tag.icon && TAG_ICONS[tag.icon]?.({ className: 'h-7 w-7 shrink-0' })}
                          {tag.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="w-full lg:w-1/2 lg:flex lg:flex-col lg:justify-end">
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight leading-[1.1] text-brand-dark mb-6">
                  {service.title}
                </h3>
                <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 mb-8 leading-snug font-medium">
                  {service.description}
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-10">
                  {service.highlights.map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-lg md:text-xl lg:text-2xl text-gray-600 font-medium">
                      <svg className="w-5 h-5 md:w-6 md:h-6 shrink-0 text-brand-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                      {item}
                    </div>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <ApplyNowButton variant="dark" iconClassName="w-8 h-8 text-lg" className="order-2 sm:order-1 px-10 py-4 rounded-full bg-brand-yellow text-brand-dark font-bold hover:bg-brand-yellow/90 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto text-lg group" />
                  <Link href={service.href} className="order-1 sm:order-2 text-brand-dark font-bold hover:text-gray-600 transition-colors text-xl md:text-2xl underline underline-offset-[6px]">Learn More</Link>
                </div>
              </div>

            </div>
            </div>
          </div>
        </section>
      ))}


      {/* Breathing room between the loan cards and the investments section */}
      <div className="h-12 md:h-20" aria-hidden="true" />

      {/* Service 5: Investment (shared with Homepage 2) */}
      <InvestmentsSection largeCards maxWidthClass="max-w-[1400px]" subtextClass="text-xl sm:text-2xl lg:text-3xl text-white/90 font-medium max-w-4xl leading-snug" eyebrowVariant="home1" headingClass="text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold tracking-tight leading-[1.04]" />

      {/* How we work (timeline from Homepage 2) */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 mb-14">
            <div>
              <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase">
                How we work
              </div>
            </div>
            <p className="text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold tracking-tight leading-[1.04] text-brand-dark">
              From application to disbursement in four simple steps.
            </p>
          </div>
          <StepsAccordion nodeRingClass="border-white" noDashes />
        </div>
      </section>

      <CeoSection />

      {/* Comparison Table (shared with Homepage 2) */}
      <ComparisonSection noDashes title="SwiftBanq compared to others" subtextClass="text-xl sm:text-2xl lg:text-3xl text-gray-600 font-medium leading-snug" maxWidthClass="max-w-[1400px]" eyebrowVariant="home1" headingClass="text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold tracking-tight leading-[1.04]" />

      {/* Testimonials Section */}
      <TestimonialsSection variant="cards" subtextClass="text-xl sm:text-2xl lg:text-3xl text-gray-600 font-medium leading-snug max-w-xl" maxWidthClass="max-w-[1400px]" headingClass="text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold tracking-tight leading-[1.04]" />

      <FAQSection title="Your questions, answered" extraFaqs={extraFaqs} hideTopBorder eyebrow="FAQs" maxWidthClass="max-w-[1400px]" headingClass="text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold tracking-tight leading-[1.04]" />


    </div>
    </>
  );
}
