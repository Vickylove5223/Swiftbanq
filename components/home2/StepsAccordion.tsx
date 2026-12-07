const defaultSteps = [
  {
    title: 'Apply online in minutes',
    body: 'Tell us what you need and upload basic documents through our secure portal, no long protocols, no branch visits.',
  },
  {
    title: 'Get assessed by our team',
    body: 'A credit analyst reviews your application, verifies your details and structures terms around your cash flow.',
  },
  {
    title: 'Receive a decision in 48 hours',
    body: 'You get a clear yes or no with rates, tenure and repayment schedule explained upfront. No hidden charges.',
  },
  {
    title: 'Get funded and grow',
    body: 'Funds land directly in your account, or go straight to your supplier or asset vendor, ready to put to work.',
  },
];

export function StepsAccordion({
  nodeRingClass = 'border-brand-gray',
  noDashes = false,
  steps: stepsProp,
}: {
  nodeRingClass?: string;
  noDashes?: boolean;
  /** Custom steps. Defaults to the standard four-step process. */
  steps?: { title: string; body: string }[];
}) {
  const steps = stepsProp ?? defaultSteps;
  return (
    <div className="relative">
      {/* Desktop horizontal timeline rail */}
      <div
        className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-[2px] bg-brand-dark/15"
        aria-hidden="true"
      />

      {/* Mobile vertical timeline rail */}
      <div
        className="lg:hidden absolute top-6 bottom-6 left-6 w-[2px] bg-brand-dark/15"
        aria-hidden="true"
      />

      <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-6">
        {steps.map((step, i) => (
          <li key={step.title} className="relative pl-16 lg:pl-0 flex flex-col group">
            {/* Timeline node */}
            <div className="absolute left-0 top-0 lg:static lg:mb-6 flex lg:justify-center">
              <span
                className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center text-sm font-extrabold tabular-nums border-4 ${nodeRingClass} transition-colors ${
                  i === 0
                    ? 'bg-brand-yellow text-brand-dark'
                    : 'bg-brand-dark text-brand-yellow group-hover:bg-brand-yellow group-hover:text-brand-dark'
                }`}
              >
                0{i + 1}
              </span>
            </div>

            {/* Step content card */}
            <div className="flex-1 bg-white rounded-[1.75rem] border border-brand-dark/10 p-6 md:p-7 flex flex-col transition-colors group-hover:border-brand-dark/25">
              <h3 className="text-xl md:text-2xl font-bold text-brand-dark tracking-tight leading-snug">
                {step.title}
              </h3>
              <p className="mt-3 text-xl text-gray-600 font-medium leading-relaxed">
                {noDashes ? step.body.replace(/, /g, ', ') : step.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
