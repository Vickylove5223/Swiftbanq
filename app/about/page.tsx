import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { CeoSection } from '@/components/CeoSection';
import { ABOUT_ICONS } from '@/components/ServiceIcons';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'SwiftBanq Credit Solutions is a licensed NBFI in Lagos, Nigeria. Learn about our mission to close the financial gap for businesses and individuals through fast, fair, and structured credit products.',
  alternates: {
    canonical: 'https://swiftbanq.com/about',
  },
  openGraph: {
    title: 'About Us | SwiftBanq Credit Solutions',
    description: 'Learn about SwiftBanq, a licensed Non-Bank Financial Institution in Lagos, Nigeria committed to delivering swift, secure, and structured credit solutions.',
    url: 'https://swiftbanq.com/about',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'About SwiftBanq Credit Solutions' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.jpg'],
  },
};

export default function AboutPage() {
  return (
    <div className="w-full bg-white">
      <PageHero title="About Us" subtitle="A licensed financial institution delivering swift, secure and structured credit across Nigeria." />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">


        {/* Mission Statement + Values */}
        <div className="mb-24 space-y-20">

          {/* Big statement + body copy */}
          <div className="flex flex-col items-start gap-12">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase -mb-4">
              Who we are
            </span>
            <h2 className="text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold tracking-tight leading-[1.04] text-brand-dark w-full">
              We exist to close the financial gap across Nigeria.
            </h2>
            <div className="w-full grid lg:grid-cols-2 gap-10 lg:gap-16 items-start text-gray-600 text-xl sm:text-2xl lg:text-3xl font-medium leading-snug">
              <div className="space-y-6">
              <p>
                We serve salary earners and businesses that need a financial partner who moves at their pace.
              </p>
              <p>
                Fast, fair and structured credit, built for the real economy.
              </p>
              </div>
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="font-heading font-extrabold text-brand-dark text-2xl sm:text-3xl mb-2">Legal Status</h3>
                  <p className="text-gray-600 text-xl sm:text-2xl lg:text-3xl font-medium leading-snug">
                    A licensed money lender in Lagos, operating under the Nigeria Money Lenders Law.
                  </p>
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-brand-dark text-2xl sm:text-3xl mb-2">Business Model</h3>
                  <p className="text-gray-600 text-xl sm:text-2xl lg:text-3xl font-medium leading-snug">
                    A non-bank financial institution offering flexible short to medium term loans.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Mission & Goal Section */}
        <div className="bg-brand-dark rounded-[2rem] p-6 sm:p-10 md:p-16 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-700 via-brand-dark to-brand-dark opacity-50"></div>
          <div className="relative z-10">
            {/* Section header removed as requested */}

            {/* Two-column layout separated by divider */}
            <div className="grid md:grid-cols-[1fr_1px_1fr] gap-0">
              {/* Mission */}
              <div className="flex flex-col items-start pb-8 md:pb-0 md:pr-10">
                <div className="w-16 h-16 mb-6 rounded-2xl bg-white p-1.5">
                  {ABOUT_ICONS.mission({ className: "w-full h-full" })}
                </div>
                <h3 className="text-3xl font-extrabold tracking-tight text-white mb-4">Our Mission</h3>
                <p className="text-gray-300 text-xl font-medium leading-relaxed">
                  To offer a range of advisory services to a diverse base of clients in a precise and professional manner capable of adding value to and unlocking potentials inherent in the client&apos;s businesses.
                </p>
              </div>

              {/* Divider */}
              <div className="hidden md:block bg-white/15 mx-8" />

              {/* Goal */}
              <div className="flex flex-col items-start pt-8 md:pt-0 md:pl-10 border-t border-white/15 md:border-t-0">
                <div className="w-16 h-16 mb-6 rounded-2xl bg-white p-1.5">
                  {ABOUT_ICONS.vision({ className: "w-full h-full" })}
                </div>
                <h3 className="text-3xl font-extrabold tracking-tight text-white mb-4">Our Vision</h3>
                <p className="text-gray-300 text-xl font-medium leading-relaxed">
                  To become the preferred choice for clients seeking advisory services based on our experience, expertise and service.
                </p>
              </div>
            </div>


          </div>
        </div>

        {/* Values, full width */}
        <div className="mt-16 md:mt-20 mb-16 md:mb-20">
          <div className="mb-16">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase mb-6">Our values</div>
            <h2 className="text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold tracking-tight leading-[1.04] text-brand-dark mb-6">We live by our values.</h2>
            <p className="text-xl sm:text-2xl text-gray-600 font-medium max-w-2xl leading-snug">
              Our core principles guide every interaction and decision we make, ensuring we always deliver our best.
            </p>
          </div>
          <div className="w-full overflow-hidden rounded-3xl border border-gray-300"><div className="-mr-px -mb-px grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: <div className="w-16 h-16">{ABOUT_ICONS.people({ className: "w-full h-full" })}</div>, title: "People First", desc: "We prioritize the needs, goals, and trust of our customers in every decision we make." },
              { icon: <div className="w-16 h-16">{ABOUT_ICONS.integrity({ className: "w-full h-full" })}</div>, title: "Integrity", desc: "We operate with honesty and transparency, no hidden fees, no false promises." },
              { icon: <div className="w-16 h-16">{ABOUT_ICONS.excellence({ className: "w-full h-full" })}</div>, title: "Excellence", desc: "We strive to exceed expectations with world-class service and performance." },
              { icon: <div className="w-16 h-16">{ABOUT_ICONS.innovation({ className: "w-full h-full" })}</div>, title: "Innovation", desc: "We embrace technology and fresh thinking to deliver smarter financial solutions." },
              { icon: <div className="w-16 h-16">{ABOUT_ICONS.customer({ className: "w-full h-full" })}</div>, title: "Customer Centric", desc: "We design every service around your needs, goals, and experience." },
              { icon: <div className="w-16 h-16">{ABOUT_ICONS.professionalism({ className: "w-full h-full" })}</div>, title: "Professionalism", desc: "We deliver with quality, clarity, and consistent standards." },
            ].map((v, i) => (
              <div key={i} className="flex flex-col gap-5 border-b border-r border-gray-300 bg-white p-7 lg:p-9">
                <div className="shrink-0">{v.icon}</div>
                <div>
                  <h4 className="font-heading font-extrabold text-brand-dark text-2xl sm:text-3xl mb-2 tracking-tight">{v.title}</h4>
                  <p className="text-gray-600 text-xl font-medium leading-snug">{v.desc}</p>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>

        {/* CEO message */}
        <div className="mt-16 md:mt-24 -mx-4 sm:-mx-6 lg:-mx-8">
          <CeoSection />
        </div>

        {/* Join the journey section */}
        <div className="mt-16 md:mt-20 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[480px] lg:h-[640px] w-full rounded-[2rem] overflow-hidden">
            <Image
              src="/team.jpg"
              alt="SwiftBanq Credit Solutions team collaborating on Digital Lending"
              fill
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold tracking-tight leading-[1.04] text-brand-dark mb-6">
              Come build with us.
            </h2>
            <p className="text-gray-600 text-xl sm:text-2xl lg:text-3xl font-medium leading-snug mb-8">
              Talented people who care about speed, integrity and real impact are welcome here.
            </p>
            <Link href="/contact" className="px-10 py-4 rounded-full bg-brand-yellow text-brand-dark font-bold hover:bg-brand-yellow/90 transition-colors inline-flex items-center justify-center gap-2 w-full sm:w-auto text-lg group">
              Get in touch
              <span className="bg-brand-dark text-brand-yellow w-8 h-8 text-lg flex items-center justify-center rounded-full transition-colors border border-transparent group-hover:bg-brand-dark/80">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function BriefcaseIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}
