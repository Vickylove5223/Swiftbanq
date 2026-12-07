import { FAQSection } from '@/components/FAQSection';

interface ServiceFAQProps {
  faqs: { question: string; answer: string }[];
}

export function ServiceFAQ({ faqs }: ServiceFAQProps) {
  return (
    <FAQSection
      faqs={faqs}
      eyebrow="FAQ"
      maxWidthClass="max-w-[1400px]"
      title="Questions? Answers."
      headingClass="text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold tracking-tight leading-[1.04]"
    />
  );
}
