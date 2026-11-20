import { Quote } from 'lucide-react';

const testimonials = [
  {
    title: 'Secured capital seamlessly',
    quote: "Swiftbanq's SME Financing helped us secure the capital we needed to fulfill a major government contract without wiping out our cash flow.",
    name: 'Chinedu K.',
    role: 'Contractor',
    product: 'SME Financing',
  },
  {
    title: 'Perfectly structured payments',
    quote: 'Acquiring our new delivery fleet was a breeze. Their asset financing structured our payments perfectly to match our monthly revenue.',
    name: 'Nkechi A.',
    role: 'Logistics Manager',
    product: 'Asset Financing',
  },
  {
    title: 'Incredibly seamless process',
    quote: 'The digital lending process is incredibly seamless. I got a loan disbursed directly to my account within minutes for a personal emergency.',
    name: 'Adebayo O.',
    role: 'Salary Earner',
    product: 'Digital Lending',
  },
  {
    title: 'Highly competitive returns',
    quote: "With their structured investment, my company's idle funds are now yielding highly competitive returns safely and securely.",
    name: 'Fatima K.',
    role: 'Financial Director',
    product: 'Investments',
  },
];

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .replace(/[^A-Za-z]/g, '')
    .slice(0, 2)
    .toUpperCase();
}

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 md:mb-16">
          <div>
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase mb-6">
              Client stories
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-brand-dark tracking-tight leading-[1.1] max-w-3xl">
              Hear what our clients are saying
            </h2>
          </div>
          <p className="text-lg md:text-xl text-gray-600 max-w-md">
            Businesses and individuals across Nigeria use Swiftbanq to fund what comes next.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {testimonials.map((t, idx) => {
            const dark = idx === 0 || idx === 3;
            return (
              <figure
                key={t.name}
                className={`rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between gap-10 transition-colors duration-300 ${
                  dark ? 'bg-brand-dark text-white' : 'bg-brand-gray text-brand-dark hover:bg-brand-yellow/20'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-8">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                        dark ? 'bg-white/10 text-brand-yellow' : 'bg-white text-brand-dark border border-brand-dark/10'
                      }`}
                    >
                      {t.product}
                    </span>
                    <span className="w-12 h-12 rounded-full bg-brand-yellow text-brand-dark flex items-center justify-center shrink-0">
                      <Quote className="w-5 h-5 fill-current" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className={`text-2xl md:text-3xl font-heading font-bold tracking-tight leading-tight mb-4 ${dark ? '!text-white' : 'text-brand-dark'}`}>
                    {t.title}
                  </h3>
                  <blockquote className={`text-lg leading-relaxed ${dark ? 'text-white/75' : 'text-gray-600'}`}>
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className={`flex items-center gap-4 pt-6 border-t ${dark ? 'border-white/10' : 'border-brand-dark/10'}`}>
                  <span
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-heading font-bold text-sm shrink-0 ${
                      dark ? 'bg-white text-brand-dark' : 'bg-brand-dark text-brand-yellow'
                    }`}
                    aria-hidden="true"
                  >
                    {initials(t.name)}
                  </span>
                  <span>
                    <span className={`block font-bold ${dark ? 'text-white' : 'text-brand-dark'}`}>{t.name}</span>
                    <span className={`block text-sm ${dark ? 'text-white/60' : 'text-gray-500'}`}>{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

      </div>
    </section>
  );
}
