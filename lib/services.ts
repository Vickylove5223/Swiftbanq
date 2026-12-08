import { Briefcase, CreditCard, Clock, CheckCircle2, TrendingUp, Building } from 'lucide-react';

export type ServiceData = {
  id: string;
  slug: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroMockLabel?: string;
  heroMockTags?: { label: string; icon?: string; active?: boolean }[];
  title: string;
  howItWorksTitle?: string;
  subServicesTitle?: string;
  benefits: {
    icon: React.ElementType;
    title: string;
    description: string;
  }[];
  howItWorks: {
    title: string;
    description: string;
  }[];
  testimonials: {
    quote: string;
    author: string;
    role: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  subServices?: {
    title: string;
    description: string;
  }[];
};

export const services: ServiceData[] = [
  {
    id: 'personal-loans',
    slug: 'personal-loans',
    subServices: [
      { title: 'Personal Loans', description: 'Quick access to personal funds for emergencies, education, and lifestyle needs.' },
      { title: 'Salary Advance', description: 'Access a portion of your next paycheck before payday to handle urgent needs.' },
      { title: 'Stock-Backed Loan', description: 'Borrow against your shares, bonds and treasury bills without selling your investments.' },
      { title: 'Car-Backed Loan', description: 'Get a quick personal loan against your vehicle and keep driving it while you repay.' },
      { title: 'Asset-Backed Loan', description: 'Borrow against an asset you own and get the funds you need without selling it.' },
      { title: 'Emergency Loans', description: 'Fast funds for unexpected costs such as medical bills or urgent repairs, when you cannot wait.' },
    ],
    heroTitle: 'Get Fast Personal Loans',
    heroSubtitle: 'Get fast personal loans for emergencies, rent, travel and the plans that matter to you.',
    heroImage: '/swiftbanq-office-4.jpg',
    heroMockLabel: 'Repayment',
    heroMockTags: [
      { label: 'Personal Loans', active: true },
      { label: 'Salary Advance', icon: '💸' },
      { label: 'Stock-Backed Loan', icon: '📈' },
      { label: 'Car-Backed Loan', icon: '🚗' },
    ],
    title: 'SwiftBanq Personal Loans, get the funds you need, fast.',
    howItWorksTitle: 'Our Personal Loan Process',
    subServicesTitle: 'Explore what we offer under Personal Loans',
    benefits: [
      {
        icon: TrendingUp,
        title: 'Competitive interest rates',
        description: 'Enjoy fair, transparent rates that keep your monthly repayments comfortable and easy to plan around.',
      },
      {
        icon: CheckCircle2,
        title: 'Minimal paperwork required',
        description: 'No long protocols. Apply online in a few clicks with basic documentation and without the stress.',
      },
      {
        icon: Clock,
        title: '24 hour turnaround time',
        description: 'Get your loan decision within 24 hours, so you can take care of what matters to you without waiting.',
      }
    ],
    howItWorks: [
      {
        title: 'Contact or Apply',
        description: 'Message us on WhatsApp or fill in our online application form to get started.'
      },
      {
        title: 'We Register You',
        description: 'We register you and collect your details and supporting documents.'
      },
      {
        title: 'We Review Your Loan',
        description: 'We review your request and send you a clear offer with your rate and repayment terms.'
      },
      {
        title: 'Receive Funds',
        description: 'Once you accept, we disburse the funds to your account and you repay in instalments.'
      }
    ],
    testimonials: [
      {
        quote: 'I needed funds for an urgent family trip and SwiftBanq came through fast. The process was straightforward, and the repayment plan fit my salary perfectly.',
        author: 'Adeoye (R) Johnson',
        role: 'Salary Earner'
      },
      {
        quote: 'When my kids\' school fees were due and cash was tight, SwiftBanq provided a salary advance in under 24 hours. A real lifesaver!',
        author: 'Chinwe Okonkwo',
        role: 'Civil Servant'
      },
      {
        quote: 'I borrowed against my car without having to give it up. The rates were fair and the team was incredibly helpful from start to finish.',
        author: 'Ibrahim Musa',
        role: 'Car-Backed Loan Client'
      }
    ],
    faqs: [
      { question: 'Who can apply for Personal Loans?', answer: 'Salary earners, professionals and other individuals with a verified source of income can apply for a personal loan.' },
      { question: 'Do I need to provide collateral?', answer: 'It depends on the loan amount and type. Many of our smaller personal loans are unsecured, while stock-backed, car-backed and asset-backed loans are secured against what you own.' },
      { question: 'How quickly can I get funded?', answer: 'Once all documents are verified, disbursements typically happen within 24 hours.' },
      { question: 'What is the maximum amount I can borrow?', answer: 'Loan limits vary based on your income, the security you provide and our credit assessment.' },
      { question: 'Are there hidden charges?', answer: 'No. All fees and interest rates are transparently communicated before you accept the loan.' }
    ]
  },
  {
    id: 'lpo-financing',
    slug: 'lpo-financing',
    subServices: [
      { title: 'Corporate LPO Finance', description: 'Direct capital to execute Local Purchase Orders from verified corporate buyers.' },
      { title: 'FMCG LPO Finance', description: 'Finance LPOs from FMCG companies and keep your supply to them on schedule.' },
      { title: 'Telecoms LPO Finance', description: 'Fund LPOs issued by telecom operators so you can deliver equipment and services.' },
      { title: 'Oil & Gas LPO Finance', description: 'Specialized financing for upstream and downstream Oil & Gas supply LPOs.' },
      { title: 'Government LPO Finance', description: 'Finance LPOs from government ministries, agencies and parastatals with confidence.' },
      { title: 'Supply LPO Finance', description: 'Funding to fulfill supply orders and keep your supply chain moving without delays.' },
    ],
    heroTitle: 'Execute Contracts with LPO Financing',
    heroSubtitle: 'Fund Local Purchase Orders fast, so you never lose a supply contract.',
    heroImage: 'https://img.magnific.com/free-photo/warehouse-manager-reading-report-tablet-about-successful-delivery-distribution-warehouse-logistics-center_342744-1554.jpg?t=st=1782722892~exp=1782726492~hmac=f7128d59f1973d532399c6b569d71bb5096d49bcbacb84dbd071f6bfec836e51&w=2000',
    heroMockLabel: 'Repayment',
    heroMockTags: [
      { label: 'Corporate LPOs', active: true },
      { label: 'Government LPOs', icon: '🏛️' },
      { label: 'Oil & Gas LPOs', icon: '⛽' },
      { label: 'FMCG LPOs', icon: '📦' },
    ],
    title: 'Our LPO Financing Process',
    howItWorksTitle: 'Our LPO Financing Process',
    subServicesTitle: 'Explore what we offer under LPO Financing',
    benefits: [
      {
        icon: TrendingUp,
        title: 'Competitive interest rates',
        description: 'Enjoy smart funding that is fair to you, managing and growing your capital without a heavy burden.',
      },
      {
        icon: CheckCircle2,
        title: 'Minimal paperwork required',
        description: 'No long protocols. Apply online in a few clicks with basic documentation and without the stress.',
      },
      {
        icon: Clock,
        title: '24 hour turnaround time',
        description: 'Get your financing decision within 24 hours. Focus on executing the contract while we fund your needs.',
      }
    ],
    howItWorks: [
      {
        title: 'Contact or Apply',
        description: 'Message us on WhatsApp or fill in our online application form to get started.'
      },
      {
        title: 'We Register You',
        description: 'We register you and collect your details and supporting documents.'
      },
      {
        title: 'We Verify Your LPO',
        description: 'We verify your LPO and the issuing organisation, then agree the facility.'
      },
      {
        title: 'We Fund Suppliers',
        description: 'We pay your suppliers directly so you can deliver, and your client settles the invoice.'
      }
    ],
    testimonials: [
      {
        quote: 'We won a massive government supply contract but lacked the upfront capital. SwiftBanq funded our suppliers within days.',
        author: 'Olamide Peters',
        role: 'Managing Director, OP Logistics'
      },
      {
        quote: 'The LPO financing process was incredibly smooth. They understand the urgency of corporate procurement.',
        author: 'Emeka Nnamdi',
        role: 'Contractor'
      },
      {
        quote: 'Thanks to SwiftBanq, we can bid for larger Oil & Gas contracts knowing we have a reliable financial partner to back us up.',
        author: 'Sarah Bello',
        role: 'Operations Head'
      }
    ],
    faqs: [
      { question: 'What types of contracts do you finance?', answer: 'We finance LPOs from reputable FMCGs, Telecoms, Oil & Gas companies, and government parastatals.' },
      { question: 'Do you fund the full contract value?', answer: 'We typically fund up to 70% of the contract value or the total cost of supplies, whichever is applicable.' },
      { question: 'Who pays the supplier?', answer: 'We make payments directly to the verified supplier or manufacturer to ensure funds are utilized for the contract.' },
      { question: 'How quickly can I get funded?', answer: 'Upon verification of the LPO, funding is usually processed within 24 hours.' },
      { question: 'Are there hidden charges?', answer: 'No, all setup fees and interest rates are clearly stated upfront.' }
    ]
  },
  {
    id: 'contract-bridge',
    slug: 'contract-bridge',
    subServices: [
      { title: 'Contract Finance', description: 'Working capital to mobilise, buy materials and execute an awarded contract while you wait for payment.' },
      { title: 'Bridge Finance', description: 'Short-term funding to cover a cash gap and keep your operations running until expected funds arrive.' },
      { title: 'Project Execution', description: 'Funding to keep active projects on schedule, from site mobilisation to final delivery.' },
    ],
    heroTitle: 'Keep Projects Moving with Contract & Bridge Finance',
    heroSubtitle: 'Fund active jobs and cover cash gaps while you wait for payment.',
    heroImage: '/images/svc-contract.jpg',
    heroMockLabel: 'Bridge Term',
    heroMockTags: [
      { label: 'Contract Finance', active: true },
      { label: 'Bridge Finance', icon: '🌉' },
      { label: 'Project Execution', icon: '🏗️' },
    ],
    title: 'Our Contract & Bridge Finance Process',
    howItWorksTitle: 'Our Contract & Bridge Finance Process',
    subServicesTitle: 'Explore what we offer under Contract & Bridge Finance',
    benefits: [
      {
        icon: TrendingUp,
        title: 'Competitive interest rates',
        description: 'Fair, transparent pricing so short-term funding does not become a heavy burden on your project.',
      },
      {
        icon: CheckCircle2,
        title: 'Minimal paperwork required',
        description: 'Apply online in a few clicks with your contract or award letter and basic documentation.',
      },
      {
        icon: Clock,
        title: '24 hour turnaround time',
        description: 'Get a financing decision within 24 hours and keep your project on schedule.',
      }
    ],
    howItWorks: [
      {
        title: 'Contact or Apply',
        description: 'Message us on WhatsApp or fill in our online application form to get started.'
      },
      {
        title: 'We Register You',
        description: 'We register you and collect your details and supporting documents.'
      },
      {
        title: 'We Review Your Contract',
        description: 'We review your contract or cash-flow need, then agree the facility and repayment terms.'
      },
      {
        title: 'We Release Funds',
        description: 'We release the funds so you can execute the job or bridge the gap, then you repay as agreed.'
      }
    ],
    testimonials: [
      {
        quote: 'We had an awarded contract but needed funds to mobilise. SwiftBanq moved quickly and we started on schedule.',
        author: 'Olamide Peters',
        role: 'Managing Director, OP Logistics'
      },
      {
        quote: 'Their bridge finance covered a short cash gap and kept our operations running while we waited for payment.',
        author: 'Emeka Nnamdi',
        role: 'Contractor'
      },
      {
        quote: 'Clear terms, no surprises, and a team that understands the pressure of project deadlines.',
        author: 'Sarah Bello',
        role: 'Operations Head'
      }
    ],
    faqs: [
      { question: 'What is contract finance?', answer: 'Contract finance gives you working capital to execute an awarded contract, such as buying materials and mobilising your team, before the client pays.' },
      { question: 'What is bridge finance?', answer: 'Bridge finance is short-term funding that covers a temporary cash gap until expected funds arrive.' },
      { question: 'How quickly can I get funded?', answer: 'Once your documents are verified, a decision is usually made within 24 hours.' },
      { question: 'What documents do I need?', answer: 'Typically your contract or award letter, company details and proof of the expected payment. Our team will confirm what applies to you.' },
      { question: 'Are there hidden charges?', answer: 'No, all fees and interest rates are clearly stated upfront.' }
    ]
  },
  {
    id: 'asset-financing',
    slug: 'asset-financing',
    subServices: [
      { title: 'Machinery', description: 'Buy the machines your business operation needs and pay over time with flexible monthly repayments.' },
      { title: 'Vehicle Acquisition', description: 'Acquire cars, delivery vans, or trucks for personal or business use with easy monthly payments.' },
      { title: 'Equipment Acquisition', description: 'Procure office equipment, industrial machinery, and IT infrastructure without upfront capital.' },
      { title: 'Building Acquisition', description: 'Finance the acquisition of commercial or business premises to establish or expand your operations.' },
      { title: 'Medical Equipment', description: 'Finance diagnostic and clinical equipment for your hospital, clinic or pharmacy.' },
      { title: 'Industrial Machinery', description: 'Fund heavy-duty machinery and plant to raise your production capacity.' },
    ],
    heroTitle: 'Acquire Assets without the Heavy Burden',
    heroSubtitle: 'Get the vehicles and equipment your business needs, and pay over time.',
    heroImage: '/images/asset-finance-car.jpg',
    heroMockLabel: 'Business Term',
    heroMockTags: [
      { label: 'Machinery', active: true },
      { label: 'Vehicle Acquisition', icon: '🚗' },
      { label: 'Equipment Acquisition', icon: '⚙️' },
      { label: 'Industrial Machinery', icon: '🏭' },
    ],
    title: 'SwiftBanq Asset Financing, unlock the equipment you need, fast.',
    howItWorksTitle: 'Our Asset Financing Process',
    subServicesTitle: 'Explore what we offer under Asset Financing',    benefits: [
      {
        icon: TrendingUp,
        title: 'Competitive interest rates',
        description: 'Enjoy smart funding that is fair to you, managing and growing your capital without a heavy burden.',
      },
      {
        icon: CheckCircle2,
        title: 'Minimal paperwork required',
        description: 'No long protocols. Apply online in a few clicks with basic documentation and without the stress.',
      },
      {
        icon: Clock,
        title: '24 hour turnaround time',
        description: 'Get your financing decision within 24 hours. Focus on operations while we procure your needs.',
      }
    ],
    howItWorks: [
      {
        title: 'Contact or Apply',
        description: 'Message us on WhatsApp or fill in our online application form to get started.'
      },
      {
        title: 'We Register You',
        description: 'We register you and collect your details and supporting documents.'
      },
      {
        title: 'We Review Your Asset',
        description: 'We review your proforma invoice and agree the terms, including your equity contribution.'
      },
      {
        title: 'We Buy the Asset',
        description: 'We buy the asset and hand it over to you, and you repay in monthly instalments.'
      }
    ],
    testimonials: [
      {
        quote: 'Upgrading our delivery fleet was seamless. SwiftBanq bought the vans, and we pay monthly from our profits.',
        author: 'Tunde Afolabi',
        role: 'Logistics Manager'
      },
      {
        quote: 'We needed specialized medical equipment. SwiftBanq made it possible without draining our cash reserves.',
        author: 'Dr. Fatima Umar',
        role: 'Clinic Director'
      },
      {
        quote: 'The asset finance process is fast and transparent. Best financial decision we made this year.',
        author: 'Chinedu Eze',
        role: 'Factory Owner'
      }
    ],
    faqs: [
      { question: 'What kind of assets can I finance?', answer: 'We finance vehicles, office equipment, industrial machinery, and specialized medical/IT equipment.' },
      { question: 'Do I need to make a down payment?', answer: 'Yes, a minimum equity contribution (typically 20% to 30%) is required depending on the asset.' },
      { question: 'Who owns the asset during repayment?', answer: 'The asset remains in SwiftBanq\'s name as security until the final installment is paid, after which ownership is transferred to you.' },
      { question: 'How quickly can I get funded?', answer: 'Once equity is paid and documents verified, we proceed with procurement within 24 hours.' },
      { question: 'Are there hidden charges?', answer: 'No. The total cost of the lease, including insurance and tracking (if applicable), is communicated upfront.' }
    ]
  },
  {
    id: 'invoice-discounting',
    slug: 'invoice-discounting',
    subServices: [
      { title: 'Corporate Invoice Discounting', description: 'Get up to 70% of your verified corporate invoice value upfront while payment is pending.' },
      { title: 'Government Invoice Discounting', description: 'Unlock cash tied up in invoices owed by government ministries, agencies and parastatals.' },
      { title: 'FMCG Invoice Discounting', description: 'Get paid upfront on invoices issued to FMCG companies and keep supplying without delay.' },
    ],
    heroTitle: 'Get Discounts on Unpaid Invoices',
    heroSubtitle: 'Get up to 70% of your unpaid invoices paid out immediately.',
    heroImage: 'https://img.magnific.com/free-photo/young-black-race-man-with-blueprint-stading-near-glass-building_1157-50906.jpg?t=st=1782723001~exp=1782726601~hmac=6f790a9dfc7ffa0322910a10e475bec41adea815d27a9dc8c8dd35ab3ad07892&w=2000',
    heroMockLabel: 'Short term',
    heroMockTags: [
      { label: 'Corporate Invoices', active: true },
      { label: 'Government Invoices', icon: '🏛️' },
      { label: 'FMCG Invoices', icon: '📦' },
    ],
    title: 'SwiftBanq invoice discounting, unlock cash tied up in unpaid invoices, fast.',
    howItWorksTitle: 'Our Invoice Discounting Process',
    subServicesTitle: 'Explore what we offer under Invoice Discounting',
    benefits: [
      {
        icon: TrendingUp,
        title: 'Competitive interest rates',
        description: 'Enjoy smart funding that is fair to you, managing and growing your capital without a heavy burden.',
      },
      {
        icon: CheckCircle2,
        title: 'Minimal paperwork required',
        description: 'No long protocols. Apply online in a few clicks with basic documentation and without the stress.',
      },
      {
        icon: Clock,
        title: '24 hour turnaround time',
        description: 'Get your invoice discounted within 24 hours. Focus on your next contract while we fund your needs.',
      }
    ],
    howItWorks: [
      {
        title: 'Contact or Apply',
        description: 'Message us on WhatsApp or fill in our online application form to get started.'
      },
      {
        title: 'We Register You',
        description: 'We register you and collect your details and supporting documents.'
      },
      {
        title: 'We Verify Invoice',
        description: 'We verify your invoice and the evidence of job completion with your client.'
      },
      {
        title: 'Get Paid Upfront',
        description: 'Get up to 70% of the invoice value in 24 hours, and the balance when your client pays.'
      }
    ],
    testimonials: [
      {
        quote: 'SwiftBanq is a game changer! They discounted my invoice within 24 hours and I met my payroll obligations without stress.',
        author: 'Adeoye (R) Johnson',
        role: 'CEO, Tech Solutions'
      },
      {
        quote: 'The prompt invoice discounting service meant we didn\'t have to halt operations while waiting for a major client to pay.',
        author: 'Bisola Alabi',
        role: 'Managing Director'
      },
      {
        quote: 'Cash flow is king, and SwiftBanq ensures ours is never tied up in unpaid invoices. Exceptional and fast service.',
        author: 'Kenneth Okorie',
        role: 'Business Owner'
      }
    ],
    faqs: [
      { question: 'Who can use Invoice Discounting?', answer: 'Registered businesses that supply goods or services to reputable corporate organizations or government bodies on credit terms.' },
      { question: 'Do I need to be an existing customer?', answer: 'No, but you will need to open an account and undergo a basic KYC verification process.' },
      { question: 'What percentage of my invoice will I get?', answer: 'We typically discount up to 70% of the verified invoice value.' },
      { question: 'How quickly can I get funded?', answer: 'Upon successful verification of the invoice with the issuer, funding is processed within 24 hours.' },
      { question: 'Are there setup fees or hidden charges?', answer: 'No. We charge a transparent discount fee based on the tenure of the invoice.' }
    ]
  },
  {
    id: 'investments',
    slug: 'investments',
    subServices: [
      { title: 'Fixed Deposits', description: 'Secure investments with guaranteed returns over fixed tenures.' },
      { title: 'Target Savings', description: 'Structured plans to help you save towards specific goals.' },
      { title: 'Corporate Treasury', description: 'Portfolio management and treasury solutions for businesses.' }
    ],
    heroTitle: 'Start investing with as little as ₦10,000',
    heroSubtitle: 'Earn 8%–20% interest per annum when you invest with us at SwiftBanq.',
    heroImage: '/images/invest-two-men-phone.jpg',
    title: 'SwiftBanq Investments, secure your financial future today.',
    howItWorksTitle: 'Our Investment Process',
    subServicesTitle: 'Explore what we offer under Investments',
    benefits: [
      {
        icon: TrendingUp,
        title: 'Competitive returns',
        description: 'Benefit from high-yield investment opportunities that maximise your returns, helping you reach your financial targets faster.',
      },
      {
        icon: CheckCircle2,
        title: 'Flexible investment options',
        description: 'Choose from a variety of plans designed to fit your financial goals, whether you prefer short-term gains or long-term growth.',
      },
      {
        icon: Briefcase,
        title: 'Expertly curated investments',
        description: 'Rest easy knowing that our team of experts carefully selects and manages each investment opportunity to ensure optimal performance.',
      }
    ],
    howItWorks: [
      {
        title: 'Contact or Apply',
        description: 'Message us on WhatsApp or fill in our online application form to get started.'
      },
      {
        title: 'We Register You',
        description: 'We register you and collect your details and supporting documents.'
      },
      {
        title: 'We Set Up Your Plan',
        description: 'We help you choose the plan that fits your goals and confirm your investment terms.'
      },
      {
        title: 'Fund and Earn',
        description: 'Fund your plan and start earning competitive returns over your chosen tenure.'
      }
    ],
    testimonials: [
      {
        quote: 'SwiftBanq Investments has helped me secure my family\'s future. The returns are excellent and the platform is so easy to use.',
        author: 'Ngozi Adebayo',
        role: 'Business Owner'
      },
      {
        quote: 'I started with a small amount and have watched my wealth grow consistently. Highly recommend their curated plans!',
        author: 'Emmanuel Chukwu',
        role: 'Civil Engineer'
      },
      {
        quote: 'Their expert team takes the stress out of investing. I know my money is in safe hands and growing steadily.',
        author: 'Aisha Bello',
        role: 'Marketing Manager'
      }
    ],
    faqs: [
      { question: 'What is the minimum amount I can invest?', answer: 'You can start investing with as little as ₦10,000.' },
      { question: 'Are my investments safe?', answer: 'All investments carry some level of risk. Review the terms, tenure and expected returns of each plan carefully, and speak with our team if you have any questions before you invest.' },
      { question: 'Can I withdraw my money at any time?', answer: 'Withdrawal terms depend on the specific investment plan you choose. Some plans offer flexible withdrawals, while others have fixed tenures.' },
      { question: 'What kind of returns can I expect?', answer: 'Returns vary by plan, but we offer competitive rates up to 20% per annum on our premium investment options.' },
      { question: 'How do I track my investment?', answer: 'You can monitor your investment growth, view statements, and manage your portfolio directly through your user dashboard.' }
    ]
  }
];


/** Hero photo + option card, matching the homepage service cards. */
export const heroCards: Record<string, {
  image: string;
  imagePos?: string;
  termLabel: string;
  terms: number[];
  activeTerm: number;
  tags: { label: string; icon?: string; active?: boolean }[];
}> = {
  'personal-loans': {
    image: '/images/svc-personal-professional.jpg',
    imagePos: '20% 20%',
    termLabel: 'Repayment', terms: [3, 6, 12], activeTerm: 6,
    tags: [
      { label: 'Personal Loans', active: true },
      { label: 'Salary Advance', icon: 'salary' },
      { label: 'Stock-Backed Loan', icon: 'capital' },
      { label: 'Car-Backed Loan', icon: 'vehicle' },
    ],
  },
  'lpo-financing': {
    image: '/images/svc-lpo.jpg',
    termLabel: 'Repayment', terms: [3, 6, 12], activeTerm: 6,
    tags: [
      { label: 'Corporate LPOs', active: true },
      { label: 'Government LPOs', icon: 'govt' },
      { label: 'Oil & Gas LPOs', icon: 'oil' },
      { label: 'FMCG LPOs', icon: 'supply' },
    ],
  },
  'contract-bridge': {
    image: '/images/svc-contract.jpg',
    termLabel: 'Bridge Term', terms: [6, 12, 18], activeTerm: 12,
    tags: [
      { label: 'Contract Finance', active: true },
      { label: 'Bridge Finance', icon: 'bridge' },
      { label: 'Project Execution', icon: 'project' },
    ],
  },
  'asset-financing': {
    image: '/images/svc-asset-fleet.jpg',
    imagePos: '50% 30%',
    termLabel: 'Business Term', terms: [12, 24, 36], activeTerm: 24,
    tags: [
      { label: 'Machinery', active: true },
      { label: 'Vehicle Acquisition', icon: 'vehicle' },
      { label: 'Equipment Acquisition', icon: 'equipment' },
      { label: 'Medical Equipment', icon: 'medical' },
    ],
  },
  'invoice-discounting': {
    image: '/images/svc-invoice-2.jpg',
    termLabel: 'Short term', terms: [3, 6, 9], activeTerm: 6,
    tags: [
      { label: 'Corporate Invoices', active: true },
      { label: 'Government Invoices', icon: 'govt' },
      { label: 'FMCG Invoices', icon: 'supply' },
    ],
  },
  investments: {
    image: '/images/invest-two-men-phone.jpg',
    termLabel: 'Investment term', terms: [3, 6, 12], activeTerm: 12,
    tags: [
      { label: 'Fixed Returns', active: true },
      { label: 'Flexible Plans' },
      { label: 'From ₦10,000' },
      { label: '8%–20% p.a.' },
    ],
  },
};

/** Explainer section shown straight after each service hero. */
export const serviceOverviews: Record<string, {
  title: string;
  intro: string;
}> = {
  'personal-loans': {
    title: 'Get help from a trusted lender',
    intro: 'Quick personal loans with clear terms and no surprises.',
  },
  'lpo-financing': {
    title: 'Fund your supply orders with confidence',
    intro: 'Won a Local Purchase Order but need cash to deliver it? We finance verified orders so you can supply on time and grow your business.',
  },
  'contract-bridge': {
    title: 'Keep your projects and cash flow moving',
    intro: 'Funding to execute active jobs or cover a short cash gap while you wait to be paid.',
  },
  'asset-financing': {
    title: 'Own the assets your business needs',
    intro: 'Acquire the vehicles, machinery and equipment you need, and pay over time.',
  },
  'invoice-discounting': {
    title: 'Turn unpaid invoices into working cash',
    intro: 'Do not wait 30, 60 or 90 days to be paid. Unlock the money tied up in your invoices and keep your business running smoothly.',
  },
  investments: {
    title: 'Grow your money with SwiftBanq',
    intro: 'Start with as little as ₦10,000 and earn 8% to 20% per annum on a plan that suits your goals and your timeline.',
  },
};

/** Split "pitch + amount/duration picker" section shown straight after each service hero. */
export const serviceCalculators: Record<string, {
  eyebrow: string; title: string; intro: string; points: string[];
  amountLabel: string; durationLabel: string;
  amount: { min: number; max: number; step: number; start: number };
  months: { min: number; max: number; start: number };
  cta: string;
}> = {
  'personal-loans': {
    eyebrow: 'Personal loans',
    title: 'Get the loan that you need',
    intro: 'Tell us how much you need and for how long. Apply online and get a decision within 24 hours.',
    points: ['Get an online decision', 'Know your rate before you commit', 'Minimal paperwork'],
    amountLabel: 'How much would you like to borrow?', durationLabel: 'How long for?',
    amount: { min: 100000, max: 20000000, step: 100000, start: 1000000 },
    months: { min: 1, max: 12, start: 6 },
    cta: 'Start my application',
  },
  'lpo-financing': {
    eyebrow: 'LPO financing',
    title: 'Fund your next supply order',
    intro: 'Share the size of your purchase order and how long you need the funds. We settle your vendors directly.',
    points: ['Direct vendor settlement', '24-hour evaluation', 'Low interest rates'],
    amountLabel: 'How much do you need to fulfil the order?', durationLabel: 'How long until you get paid?',
    amount: { min: 500000, max: 20000000, step: 100000, start: 5000000 },
    months: { min: 1, max: 12, start: 3 },
    cta: 'Start my application',
  },
  'contract-bridge': {
    eyebrow: 'Contract & bridge finance',
    title: 'Fund the job while you wait to be paid',
    intro: 'Tell us how much you need to execute a contract or cover a cash gap, and for how long.',
    points: ['Fast evaluation', 'Flexible repayment', 'Minimal paperwork'],
    amountLabel: 'How much funding do you need?', durationLabel: 'How long do you need it?',
    amount: { min: 500000, max: 20000000, step: 100000, start: 5000000 },
    months: { min: 1, max: 18, start: 12 },
    cta: 'Start my application',
  },
  'asset-financing': {
    eyebrow: 'Asset financing',
    title: 'Get the asset, pay over time',
    intro: 'Pick the value of the vehicle or equipment you want and a term that suits your cash flow.',
    points: ['No heavy collateral', 'Custom payment schedules', 'Terms up to 36 months'],
    amountLabel: 'What is the asset worth?', durationLabel: 'How long to repay?',
    amount: { min: 500000, max: 20000000, step: 100000, start: 5000000 },
    months: { min: 6, max: 36, start: 24 },
    cta: 'Start my application',
  },
  'invoice-discounting': {
    eyebrow: 'Invoice discounting',
    title: 'Get paid before your customer does',
    intro: 'Enter the value of your unpaid invoices and when they are due. We advance the cash, often the same day.',
    points: ['Same-day funding', 'Instalment repayment', 'No waiting on slow payers'],
    amountLabel: 'How much are your invoices worth?', durationLabel: 'When are they due?',
    amount: { min: 500000, max: 20000000, step: 100000, start: 3000000 },
    months: { min: 1, max: 9, start: 3 },
    cta: 'Start my application',
  },
  investments: {
    eyebrow: 'Investments',
    title: 'See how your money can grow',
    intro: 'Choose how much you want to invest and for how long. Earn 8% to 20% per annum with SwiftBanq.',
    points: ['Start from ₦10,000', 'Fixed, predictable returns', 'Flexible plans'],
    amountLabel: 'How much would you like to invest?', durationLabel: 'How long for?',
    amount: { min: 100000, max: 20000000, step: 100000, start: 1000000 },
    months: { min: 3, max: 24, start: 12 },
    cta: 'Start investing',
  },
};
