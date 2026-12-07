import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone } from 'lucide-react';
import { FooterCtaButtons } from '@/components/FooterCtaButtons';
import { FooterCtaHeading } from '@/components/FooterCtaHeading';
import { FooterBrandMark } from '@/components/FooterBrandMark';
import { FooterSocialIcon } from '@/components/FooterSocialIcon';
import { FooterCtaSubtext } from '@/components/FooterCtaSubtext';

const WHATSAPP =
  'https://wa.me/2347086429380?text=Hi%20Swiftbanq!%20I%27d%20like%20to%20speak%20with%20your%20sales%20team%20about%20your%20financial%20services.%20Could%20you%20please%20assist%20me%3F';

const columns = [
  {
    title: 'Products',
    links: [
      { href: '/products/sme-loans', label: 'SME Financing' },
      { href: '/products/asset-financing', label: 'Asset Financing' },
      { href: '/products/asset-financing', label: 'Equipment Financing' },
      { href: '/products/sme-loans', label: 'Digital Lending' },
      { href: '/products/investments', label: 'Investment' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About Us' },
      { href: '/blog', label: 'Our Blog' },
      { href: '/contact', label: 'Contact Us' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy-policy', label: 'Privacy Policy' },
      { href: '/cookie-policy', label: 'Cookie Policy' },
      { href: '/data-protection', label: 'Data Protection' },
      { href: '/complaints-policy', label: 'Complaints Policy' },
    ],
  },
];

const socials = [
  { href: 'https://www.linkedin.com/company/swiftbanq', label: 'IN', name: 'LinkedIn' },
  { href: 'https://x.com/swiftbanq', label: 'X', name: 'X (Twitter)' },
  { href: WHATSAPP, label: 'WA', name: 'WhatsApp' },
];

export function Footer() {
  return (
    <div className="bg-brand-dark text-white relative overflow-hidden">
      {/* ───────── Pre-footer CTA ───────── */}
      <section aria-label="Get started with SwiftBanq" className="relative bg-brand-dark py-32 md:py-40 overflow-hidden">
        {/* Pattern - Left */}
        <div className="absolute top-0 h-[800px] w-[550px] pointer-events-none select-none z-0 opacity-40" style={{ left: '-440px' }}>
          <Image src="/pattern 4.svg" alt="SwiftBanq Credit Solutions Design Elements" fill className="object-cover object-left-top" />
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-r from-transparent to-[#1a1a1a]" />
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#1a1a1a] to-transparent" />
        </div>
        {/* Pattern - Right (mirrored) */}
        <div className="absolute top-0 h-[800px] w-[550px] pointer-events-none select-none z-0 opacity-40 scale-x-[-1]" style={{ right: '-440px' }}>
          <Image src="/pattern 4.svg" alt="SwiftBanq Credit Solutions Footer Pattern" fill className="object-cover object-left-top" />
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-r from-transparent to-[#1a1a1a]" />
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#1a1a1a] to-transparent" />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FooterCtaHeading />
          <FooterCtaSubtext />
          <FooterCtaButtons whatsappHref={WHATSAPP} />
        </div>
      </section>

      {/* ───────── Footer ───────── */}
      <footer aria-label="Site footer" className="relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-white/10" />

          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-14 lg:gap-10 pt-16 md:pt-20 pb-12">
            {/* Brand + mark */}
            <div className="flex flex-col justify-between gap-12">
              <div>
                <Link href="/" className="inline-block" aria-label="SwiftBanq Credit Solutions, home">
                  <Image src="/SBQ_Logo.svg" alt="SwiftBanq Credit Solutions" width={240} height={60} className="brightness-0 invert h-10 md:h-12 w-auto" />
                </Link>
                <p className="mt-6 text-white/65 text-base md:text-lg font-medium leading-relaxed max-w-sm">
                  Empowering financial growth through smart, accessible credit solutions for businesses and individuals across Nigeria.
                </p>
              </div>
              <FooterBrandMark className="hidden lg:block w-[300px]" />
            </div>

            {/* Links + contact */}
            <div>
              <nav aria-label="Footer navigation" className="grid grid-cols-2 sm:grid-cols-3 gap-10">
                {columns.map((col) => (
                  <div key={col.title}>
                    <h3 className="text-white text-base md:text-lg font-bold mb-5">{col.title}</h3>
                    <ul className="space-y-3.5">
                      {col.links.map((l) => (
                        <li key={l.label}>
                          <Link href={l.href} className="text-base md:text-lg text-white/65 font-medium hover:text-brand-yellow transition-colors">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>

              <div className="mt-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="flex flex-wrap gap-3">
                  <a
                    href="mailto:enquiries@swiftbanq.com"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-white/25 text-base md:text-lg font-bold hover:bg-brand-yellow hover:text-brand-dark hover:border-brand-yellow transition-colors"
                  >
                    <Mail className="w-5 h-5" aria-hidden="true" /> enquiries@swiftbanq.com
                  </a>
                  <a
                    href="tel:+2347086429380"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-white/25 text-base md:text-lg font-bold hover:bg-brand-yellow hover:text-brand-dark hover:border-brand-yellow transition-colors"
                  >
                    <Phone className="w-5 h-5" aria-hidden="true" /> 07086429380
                  </a>
                </div>
                <ul className="flex gap-2.5">
                  {socials.map((s) => (
                    <li key={s.name}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.name}
                        className="w-12 h-12 rounded-full border border-white/25 flex items-center justify-center text-sm font-bold hover:bg-brand-yellow hover:text-brand-dark hover:border-brand-yellow transition-colors"
                      >
                        <FooterSocialIcon name={s.name} label={s.label} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <address className="mt-10 not-italic text-base md:text-lg text-white/65 font-medium leading-relaxed">
                6, Babatunde Jose Street,<br />
                Off Ademola Adetokunbo V.I,<br />
                Lagos, Nigeria.
              </address>

              <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-base text-white/65 font-medium">
                <p>Copyright &copy; {new Date().getFullYear()} SwiftBanq Credit Solutions. All rights reserved.</p>
                <div className="flex gap-5">
                  <Link href="/privacy-policy" className="hover:text-brand-yellow transition-colors">Privacy</Link>
                  <Link href="/cookie-policy" className="hover:text-brand-yellow transition-colors">Cookies</Link>
                  <Link href="/complaints-policy" className="hover:text-brand-yellow transition-colors">Complaints</Link>
                </div>
              </div>
            </div>
          </div>

          {/* Regulatory disclaimer */}
          <div className="border-t border-white/10 py-10 text-base text-white/45 space-y-4 leading-[1.8] font-medium">
            <p>
              Loans and financing options are subject to approval, terms, and conditions. Interest rates and repayment structures may vary based on creditworthiness, market conditions, and regulatory guidelines.
            </p>
            <p>
              SwiftBanq Credit Solutions is a duly licensed money lending institution operating under the regulatory framework of the Lagos State Money Lenders Law. We are not a deposit-taking commercial bank, but a financial partner empowering growth through accessible credit and structured investment.
            </p>
            <p>
              Treasury investments and structured borrowing solutions are subject to risk. Past performance does not guarantee future results. Please carefully review all agreements and documentation prior to making financial decisions. If you have any questions regarding SwiftBanq&apos;s offerings, please contact us directly.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
