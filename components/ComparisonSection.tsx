import { Check, Minus } from 'lucide-react';

const comparisonRows = [
  {
    criteria: 'Approval turnaround',
    swiftbanq: 'Decision within 24 hours',
    bank: 'Weeks of committee reviews',
    financeHouse: '3–7 business days',
  },
  {
    criteria: 'Documentation & collateral',
    swiftbanq: 'Minimal docs, no heavy collateral',
    bank: 'Heavy collateral & long paperwork',
    financeHouse: 'Rigid guarantor & asset demands',
  },
  {
    criteria: 'Fee transparency',
    swiftbanq: 'Zero hidden charges, clear upfront terms',
    bank: 'Multiple admin & processing fees',
    financeHouse: 'Often unclear penalty clauses',
  },
  {
    criteria: 'Repayment flexibility',
    swiftbanq: 'Structured around your cash flow',
    bank: 'Rigid fixed monthly schedules',
    financeHouse: 'Standard fixed instalments',
  },
  {
    criteria: 'Financing scope',
    swiftbanq: 'SME, LPO, Asset & Invoice Discounting',
    bank: 'Mainly large corporate facilities',
    financeHouse: 'Narrow single-product focus',
  },
  {
    criteria: 'Fixed deposit investing',
    swiftbanq: 'NGN & USD from ₦10,000, no max',
    bank: 'Low savings & deposit yields',
    financeHouse: 'Higher entry minimums',
  },
  {
    criteria: 'Dedicated support',
    swiftbanq: 'Real credit analyst & WhatsApp support',
    bank: 'Branch queues & ticket systems',
    financeHouse: 'Call-center only',
  },
];

type ComparisonSectionProps = {
  /** Container width class so Homepage 1 (`max-w-7xl`) and Homepage 2 (`max-w-[1400px]`) match their layouts. */
  maxWidthClass?: string;
  /** Eyebrow tag style: `'home1'` uses the rounded pill outline, `'home2'` uses the yellow-dot badge. */
  eyebrowVariant?: 'home1' | 'home2';
  /** Optional bottom transition slot (used on Homepage 2). */
  bottomSlot?: React.ReactNode;
  /** Heading size/font classes (colour is fixed to brand-dark). */
  headingClass?: string;
  title?: string;
  /** Hide the grey dash markers (and en dashes) in the competitor columns. */
  noDashes?: boolean;
  subtextClass?: string;
};

export function ComparisonSection({
  maxWidthClass = 'max-w-[1400px]',
  eyebrowVariant = 'home2',
  bottomSlot,
  subtextClass = 'text-xl text-gray-600 leading-relaxed',
  noDashes = false,
  title = 'How SwiftBanq compares to traditional lenders.',
  headingClass = 'text-3xl md:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.15]',
}: ComparisonSectionProps) {
  return (
    <section className={`pt-20 md:pt-28 ${bottomSlot ? 'pb-0' : 'pb-16 md:pb-24'} bg-white`}>
      <div className={`${maxWidthClass} mx-auto px-4 sm:px-6 lg:px-8`}>
        <div className="grid lg:grid-cols-2 gap-8 mb-14 items-end">
          <div>
            {eyebrowVariant === 'home1' ? (
              <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase">
                Why choose SwiftBanq
              </div>
            ) : (
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-[11px] font-bold uppercase tracking-[0.14em] bg-brand-yellow/60 text-brand-dark">
                <span className="w-1.5 h-1.5 bg-brand-dark" aria-hidden="true" />
                Why choose SwiftBanq
              </span>
            )}
            <h2 className={`mt-6 ${headingClass} text-brand-dark`}>
              {title}
            </h2>
          </div>
          <p className={subtextClass}>
            See how our speed, flexibility, and fixed-deposit returns stack up against commercial banks and other finance houses in Nigeria.
          </p>
        </div>

        <div className="rounded-[2rem] border border-brand-dark/15 bg-white overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left border-collapse">
              <thead>
                <tr className="border-b border-brand-dark/10">
                  <th scope="col" className="py-6 px-6 md:px-8 text-xl font-bold text-gray-600 w-[24%]">
                    What matters
                  </th>
                  <th scope="col" className="py-6 px-6 md:px-8 bg-brand-dark text-white w-[28%]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xl font-extrabold tracking-tight">SwiftBanq</span>
                      <span className="px-3 py-1 rounded-full bg-brand-yellow text-brand-dark text-sm font-extrabold uppercase tracking-wider">
                        Best choice
                      </span>
                    </div>
                  </th>
                  <th scope="col" className="py-6 px-6 md:px-8 text-xl font-bold text-brand-dark bg-[#F9FAF6] w-[24%]">
                    Commercial Banks
                  </th>
                  <th scope="col" className="py-6 px-6 md:px-8 text-xl font-bold text-brand-dark bg-[#F9FAF6] w-[24%]">
                    Other Finance Houses
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-dark/10">
                {comparisonRows.map((row) => (
                  <tr key={row.criteria} className="group">
                    <th scope="row" className="py-5 px-6 md:px-8 text-xl font-bold text-brand-dark align-middle">
                      {row.criteria}
                    </th>
                    <td className="py-5 px-6 md:px-8 bg-brand-yellow/25 text-xl font-bold text-brand-dark align-middle">
                      <span className="inline-flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-brand-dark text-brand-yellow flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        <span>{row.swiftbanq}</span>
                      </span>
                    </td>
                    <td className="py-5 px-6 md:px-8 text-xl text-gray-600 font-medium align-middle">
                      <span className="inline-flex items-center gap-2">
                        {!noDashes && <Minus className="w-4 h-4 text-gray-400 shrink-0" aria-hidden="true" />}
                        <span>{row.bank}</span>
                      </span>
                    </td>
                    <td className="py-5 px-6 md:px-8 text-xl text-gray-600 font-medium align-middle">
                      <span className="inline-flex items-center gap-2">
                        {!noDashes && <Minus className="w-4 h-4 text-gray-400 shrink-0" aria-hidden="true" />}
                        <span>{noDashes ? row.financeHouse.replace('–', ' to ') : row.financeHouse}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {bottomSlot}
    </section>
  );
}
