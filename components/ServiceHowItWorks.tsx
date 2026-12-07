import { StepsAccordion } from '@/components/home2/StepsAccordion';

interface Step {
  title: string;
  description: string;
}

interface ServiceHowItWorksProps {
  image?: string;
  steps: Step[];
  title?: string;
  howItWorksTitle?: string;
}

export function ServiceHowItWorks({ steps, title, howItWorksTitle }: ServiceHowItWorksProps) {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 mb-14">
          <div>
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase">How we work</div>
          </div>
          <h2 className="text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold tracking-tight leading-[1.04] text-brand-dark max-w-5xl">
            {howItWorksTitle || title || 'Our process'}
          </h2>
        </div>
        <StepsAccordion
          nodeRingClass="border-white"
          steps={steps.map((s) => ({ title: s.title, body: s.description }))}
        />
      </div>
    </section>
  );
}
