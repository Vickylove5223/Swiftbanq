import Image from 'next/image';

interface SubService {
  title: string;
  description: string;
}

interface ServiceSubServicesProps {
  subServices: SubService[];
  title?: string;
}

const imageMapping: Record<string, string> = {
  // SME Loans
  'Personal Loans': '/images/home-family.jpg',
  'School Fees Loans': '/images/hero-card-4.jpg',
  'Salary Advance': '/images/home-meeting.jpg',
  'Business Assets': '/images/sme-card.jpg',
  'Asset Financing': '/images/sme-card.jpg',
  'Asset-Backed Loan': '/images/home-business-men.jpg',
  'Stock-Backed Loan': '/images/serve-stock-backed.jpg',
  'Car-Backed Loan': '/images/asset-finance-car.jpg',
  'Equipment Purchase': '/images/home-business-men.jpg',
  // LPO Financing
  'LPO Finance': 'https://img.magnific.com/free-photo/warehouse-manager-reading-report-tablet-about-successful-delivery-distribution-warehouse-logistics-center_342744-1554.jpg?t=st=1782722892~exp=1782726492~hmac=f7128d59f1973d532399c6b569d71bb5096d49bcbacb84dbd071f6bfec836e51&w=2000',
  'Supply Contracts': 'https://img.magnific.com/free-photo/warehouse-manager-checking-orders-list-coordinating-parcels-packing-process-african-american-woman-supervisor-with-laptop-controlling-freight-cardboard-boxes-sealing-dispatching_482257-66197.jpg?t=st=1782726485~exp=1782730085~hmac=46daae34deef6dda3399f8e495c3b07b8907eadd108d640f0bedf963c9bdaa28&w=2000',
  'Govt Contracts': '/images/hero-card-4.jpg',
  'Oil & Gas Contracts': 'https://img.magnific.com/free-photo/portrait-smiling-technician-industrial-plant-working-diagnose-equipment_482257-126201.jpg?t=st=1782726652~exp=1782730252~hmac=691d44b882ffe4905173e76b07b8ad744f8df49977e96c03073450e49eb3fd58&w=2000',
  'Corporate LPO Finance': 'https://img.magnific.com/free-photo/warehouse-manager-reading-report-tablet-about-successful-delivery-distribution-warehouse-logistics-center_342744-1554.jpg?t=st=1782722892~exp=1782726492~hmac=f7128d59f1973d532399c6b569d71bb5096d49bcbacb84dbd071f6bfec836e51&w=2000',
  'FMCG LPO Finance': 'https://img.magnific.com/free-photo/warehouse-manager-checking-orders-list-coordinating-parcels-packing-process-african-american-woman-supervisor-with-laptop-controlling-freight-cardboard-boxes-sealing-dispatching_482257-66197.jpg?t=st=1782726485~exp=1782730085~hmac=46daae34deef6dda3399f8e495c3b07b8907eadd108d640f0bedf963c9bdaa28&w=2000',
  'Telecoms LPO Finance': 'https://img.magnific.com/free-photo/warehouse-manager-reading-report-tablet-about-successful-delivery-distribution-warehouse-logistics-center_342744-1554.jpg?t=st=1782722892~exp=1782726492~hmac=f7128d59f1973d532399c6b569d71bb5096d49bcbacb84dbd071f6bfec836e51&w=2000',
  'Oil & Gas LPO Finance': 'https://img.magnific.com/free-photo/portrait-smiling-technician-industrial-plant-working-diagnose-equipment_482257-126201.jpg?t=st=1782726652~exp=1782730252~hmac=691d44b882ffe4905173e76b07b8ad744f8df49977e96c03073450e49eb3fd58&w=2000',
  'Government LPO Finance': '/images/hero-card-4.jpg',
  'Supply LPO Finance': 'https://img.magnific.com/free-photo/warehouse-manager-checking-orders-list-coordinating-parcels-packing-process-african-american-woman-supervisor-with-laptop-controlling-freight-cardboard-boxes-sealing-dispatching_482257-66197.jpg?t=st=1782726485~exp=1782730085~hmac=46daae34deef6dda3399f8e495c3b07b8907eadd108d640f0bedf963c9bdaa28&w=2000',
  // Contract & Bridge
  'Contract Finance': '/images/svc-contract.jpg',
  'Bridge Finance': '/images/svc-contract.jpg',
  'Project Execution': '/images/svc-contract.jpg',
  // Asset Financing
  'Machinery': '/images/asset-card.jpg',
  'Vehicle Acquisition': '/images/asset-finance-car.jpg',
  'Equipment Acquisition': '/images/asset-industrial.jpg',
  'Building Acquisition': 'https://img.magnific.com/free-photo/multi-racial-builders-standing-outdoors-back-view-wearing-uniform-talking-about-new-glass-building-working-poject-city-infrastructure_1157-50888.jpg?t=st=1782727095~exp=1782730695~hmac=cc6e0f4a1f11c5f2027bc7e9ca5a637a8f7b34a6d6d7c73c5f01b5905249da40&w=2000',
  // Invoice Discounting
  'Invoice Discounting': '/images/sme-card.jpg',
  'Receivables Discounting': '/images/hero-card-1.jpg',
  'Corporate Invoice Discounting': '/images/sme-card.jpg',
  'Government Invoice Discounting': '/images/hero-card-4.jpg',
  'FMCG Invoice Discounting': '/images/sme-card.jpg',
  // Investments
  'Fixed Deposits': '/images/treasury-card.jpg',
  'Target Savings': '/images/home-family.jpg',
  'Corporate Treasury': '/images/home-business-men.jpg',
};

export function ServiceSubServices({ subServices, title }: ServiceSubServicesProps) {
  if (!subServices || subServices.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 md:mb-14">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase">Our Services</div>
          <h2 className="mt-6 text-5xl sm:text-6xl lg:text-[5rem] font-heading font-extrabold tracking-tight leading-[1.04] text-brand-dark max-w-5xl">
            {title ?? 'Explore what we offer under this product'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {subServices.map((service) => (
            <article key={service.title} className="flex flex-col rounded-[2rem] border border-gray-300 bg-white p-4">
              <div className="px-3 pt-3 pb-5">
                <h3 className="text-2xl lg:text-3xl font-extrabold text-brand-dark tracking-tight leading-snug">{service.title}</h3>
                <p className="mt-2 text-lg text-gray-600 font-medium leading-relaxed">{service.description}</p>
              </div>
              <div className="relative mt-auto aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-brand-gray">
                <Image
                  src={imageMapping[service.title] || '/images/hero-card-1.jpg'}
                  alt={service.title}
                  fill
                  quality={85}
                  sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
