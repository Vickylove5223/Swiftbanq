import { SERVICE_ICONS, TAG_ICONS } from '@/components/ServiceIcons';

export interface OverviewContent {
  title: string;
  intro: string;
}

interface SubService {
  title: string;
  description: string;
}

const ICONS = { ...SERVICE_ICONS, ...TAG_ICONS };

const ICON_BY_TITLE: Record<string, string> = {
  'Personal Loans': 'salary',
  'School Fees Loans': 'school',
  'Salary Advance': 'salary',
  'Business Assets': 'capital',
  'Asset Financing': 'capital',
  'Asset-Backed Loan': 'equipment',
  'Stock-Backed Loan': 'capital',
  'Car-Backed Loan': 'vehicle',
  'Equipment Purchase': 'equipment',
  'Emergency Loans': 'salary',
  'LPO Finance': 'supply',
  'Supply Contracts': 'supply',
  'Govt Contracts': 'govt',
  'Oil & Gas Contracts': 'oil',
  'Corporate LPO Finance': 'supply',
  'FMCG LPO Finance': 'supply',
  'Telecoms LPO Finance': 'supply',
  'Oil & Gas LPO Finance': 'oil',
  'Government LPO Finance': 'govt',
  'Supply LPO Finance': 'supply',
  'Contract Finance': 'project',
  'Project Execution': 'project',
  'Bridge Finance': 'bridge',
  Machinery: 'equipment',
  'Vehicle Acquisition': 'vehicle',
  'Equipment Acquisition': 'equipment',
  'Building Acquisition': 'govt',
  'Medical Equipment': 'medical',
  'Industrial Machinery': 'equipment',
  'Invoice Discounting': 'invoice',
  'Receivables Discounting': 'capital',
  'Government Parastatal Invoices': 'govt',
  'Corporate Invoice Discounting': 'invoice',
  'Government Invoice Discounting': 'govt',
  'FMCG Invoice Discounting': 'supply',
  'Fixed Deposits': 'investments',
  'Target Savings': 'salary',
  'Corporate Treasury': 'govt',
};

/** Centred intro straight after the hero, followed by every sub-service as a 3-column card grid. */
export function ServiceOverview({ content, subServices, label = 'Loans we give' }: { content?: OverviewContent; subServices?: SubService[]; label?: string }) {
  if (!content) return null;

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase">
            {label}
          </div>
          <h2 className="mt-6 text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold tracking-tight leading-[1.04] text-brand-dark max-w-5xl">
            {content.title}
          </h2>
          <p className="mt-6 text-xl sm:text-2xl lg:text-3xl text-gray-600 font-medium leading-snug max-w-4xl">
            {content.intro}
          </p>
        </div>

        {subServices && subServices.length > 0 && (
          <div className="mt-14 overflow-hidden rounded-3xl border border-gray-300">
           <div className="-mr-px -mb-px grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {subServices.map((item) => {
              const Icon = ICONS[ICON_BY_TITLE[item.title] ?? 'capital'];
              return (
                <div key={item.title} className="flex flex-col border-b border-r border-gray-300 bg-white p-7 lg:p-9">
                  {Icon && <Icon className="mb-6 h-[72px] w-[72px] shrink-0" />}
                  <h3 className="text-2xl md:text-3xl font-extrabold text-brand-dark tracking-tight leading-snug">{item.title}</h3>
                  <p className="mt-3 text-lg md:text-xl text-gray-600 font-medium leading-relaxed">{item.description}</p>
                </div>
              );
            })}
           </div>
          </div>
        )}
      </div>
    </section>
  );
}
