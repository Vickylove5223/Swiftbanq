import { guidesData } from '@/lib/guidesData';
import { services } from '@/lib/services';

export const dynamic = 'force-static';

const SITE = 'https://swiftbanq.com';

const SUMMARY: Record<string, string> = {
  'personal-loans': 'Quick personal loans for salary earners and professionals, including salary advance, stock-backed and car-backed loans.',
  'lpo-financing': 'Funds verified Local Purchase Orders (up to 70% of contract value or cost of supplies) and pays suppliers directly.',
  'contract-bridge': 'Contract finance to execute awarded contracts and bridge finance to cover short cash gaps.',
  'asset-financing': 'Finance for vehicles, machinery and equipment, with repayment terms up to 36 months.',
  'invoice-discounting': 'Cash advances against unpaid corporate, government and FMCG invoices, often the same day.',
  investments: 'Fixed-return investment plans from ₦500,000, earning 8% to 20% per annum.',
};

export function GET() {
  const body = `# SwiftBanq Credit Solutions

> SwiftBanq Credit Solutions is a licensed, Lagos-based Non-Bank Financial Institution (NBFI) offering personal loans, LPO financing, contract and bridge finance, asset financing, invoice discounting and investments in Nigeria. Customers start by contacting us on WhatsApp, by phone or through the online application form; we then register them and respond within 24 hours.

## Services

${services.map((s) => `- [${s.heroTitle}](${SITE}/services/${s.slug}): ${SUMMARY[s.slug] ?? s.heroSubtitle}`).join('\n')}

## Guides

${guidesData.map((g) => `- [${g.title}](${SITE}/blog/${g.slug}): ${g.excerpt}`).join('\n')}

## Company

- [About SwiftBanq](${SITE}/about): Who we are, leadership and values.
- [Apply](${SITE}/apply): Start a loan or investment application.
- [Contact](${SITE}/contact): Reach our team.
- [Guides & Resources](${SITE}/blog): All guides.

## Contact

- Address: 6, Babatunde Jose Street, Off Ademola Adetokunbo, Victoria Island, Lagos, Nigeria
- Phone: +234 708 642 9380
- WhatsApp: https://wa.me/2347086429380
- Email: enquiries@swiftbanq.com

## Policies

- [Privacy Policy](${SITE}/privacy-policy)
- [Data Protection](${SITE}/data-protection)
- [Cookie Policy](${SITE}/cookie-policy)
- [Complaints Policy](${SITE}/complaints-policy)

## Optional

- [Sitemap](${SITE}/sitemap.xml)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
