import type { ReactElement, ReactNode } from 'react';

// Flat illustrated icons in the homepage style: ink outline, brand-yellow fill, offset "sticker" shadow.
const INK = '#1a1a1a';
const YELLOW = '#FFF500';
const SH = 'translate(4 4)';

type P = { className?: string };

function Svg64({ children, className }: P & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

export const SERVICE_ICONS: Record<string, (p: P) => ReactElement> = {
  // Personal loans: a wallet with a coin
  'personal-loans': ({ className }) => (
    <Svg64 className={className}>
      <rect x={6} y={16} width={50} height={36} rx={5} transform={SH} fill={YELLOW} stroke="none" />
      <rect x={6} y={16} width={50} height={36} rx={5} fill="#fff" />
      <path d="M6 26h50" />
      <rect x={38} y={34} width={18} height={10} rx={3} fill={YELLOW} />
      <circle cx={44} cy={39} r={1.8} fill={INK} stroke="none" />
    </Svg64>
  ),
  // LPO financing: a purchase order document
  'lpo-financing': ({ className }) => {
    const sheet = 'M14 6h24l12 12v40H14z';
    return (
      <Svg64 className={className}>
        <path d={sheet} transform={SH} fill={YELLOW} stroke="none" />
        <path d={sheet} fill="#fff" />
        <path d="M38 6v12h12" fill={INK} />
        <path d="M21 30h22M21 38h22M21 46h12" />
      </Svg64>
    );
  },
  // Contract & bridge finance: a bridge
  'contract-bridge': ({ className }) => (
    <Svg64 className={className}>
      <path d="M10 44a22 22 0 0 1 44 0z" transform={SH} fill={YELLOW} stroke="none" />
      <path d="M10 44a22 22 0 0 1 44 0" fill="#fff" />
      <path d="M22 44V32M32 44V24M42 44V32" />
      <rect x={4} y={44} width={56} height={8} rx={2} fill={INK} />
    </Svg64>
  ),
  // Asset financing: a delivery truck
  'asset-financing': ({ className }) => (
    <Svg64 className={className}>
      <path d="M4 18h34v26H4zM38 26h12l8 8v10H38z" transform={SH} fill={YELLOW} stroke="none" />
      <path d="M4 18h34v26H4z" fill="#fff" />
      <path d="M38 26h12l8 8v10H38z" fill={YELLOW} />
      <circle cx={16} cy={46} r={6} fill={INK} />
      <circle cx={48} cy={46} r={6} fill={INK} />
    </Svg64>
  ),
  // Invoice discounting: an invoice with a coin
  'invoice-discounting': ({ className }) => {
    const paper = 'M10 6h32v44l-5.33 5-5.33-5-5.33 5-5.33-5-5.33 5-5.34-5z';
    return (
      <Svg64 className={className}>
        <path d={paper} transform={SH} fill={YELLOW} stroke="none" />
        <path d={paper} fill="#fff" />
        <path d="M17 17h16M17 25h20M17 33h11" />
        <circle cx={46} cy={44} r={11} fill={INK} />
        <path d="M46 38v12M42 41.5h6a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h6" stroke={YELLOW} strokeWidth={2.4} />
      </Svg64>
    );
  },
  // Investments: rising bars with an arrow
  investments: ({ className }) => (
    <Svg64 className={className}>
      <path d="M8 34h12v22H8zM26 24h12v32H26zM44 12h12v44H44z" transform={SH} fill={YELLOW} stroke="none" />
      <rect x={8} y={34} width={12} height={22} rx={2} fill="#fff" />
      <rect x={26} y={24} width={12} height={32} rx={2} fill={YELLOW} />
      <rect x={44} y={12} width={12} height={44} rx={2} fill="#fff" />
    </Svg64>
  ),
  // Trust strip
  speed: ({ className }) => (
    <Svg64 className={className}>
      <path d="M36 6L12 36h16l-4 22 26-32H34z" transform={SH} fill={YELLOW} stroke="none" />
      <path d="M36 6L12 36h16l-4 22 26-32H34z" fill="#fff" />
      <path d="M33 22L22 36h10l-2 12 12-15H32z" fill={YELLOW} stroke="none" />
    </Svg64>
  ),
  secure: ({ className }) => (
    <Svg64 className={className}>
      <path d="M32 6L10 14v16c0 14 9 22 22 28 13-6 22-14 22-28V14z" transform={SH} fill={YELLOW} stroke="none" />
      <path d="M32 6L10 14v16c0 14 9 22 22 28 13-6 22-14 22-28V14z" fill="#fff" />
      <path d="M22 32l7 7 13-14" stroke={INK} strokeWidth={3.2} />
    </Svg64>
  ),
  flexible: ({ className }) => (
    <Svg64 className={className}>
      <rect x={8} y={12} width={48} height={44} rx={5} transform={SH} fill={YELLOW} stroke="none" />
      <rect x={8} y={12} width={48} height={44} rx={5} fill="#fff" />
      <path d="M8 26h48M20 6v10M44 6v10" />
      <rect x={18} y={34} width={10} height={8} rx={2} fill={YELLOW} />
      <rect x={34} y={34} width={10} height={8} rx={2} fill="#fff" />
    </Svg64>
  ),
};

// Small illustrated icons for the loan-service tags (same ink outline + yellow offset shadow style).
export const TAG_ICONS: Record<string, (p: P) => ReactElement> = {
  school: ({ className }) => (
    <Svg64 className={className}>
      <path d="M32 12L6 26l26 14 26-14z" transform={SH} fill={YELLOW} stroke="none" />
      <path d="M16 34v12c0 4 8 8 16 8s16-4 16-8V34" fill="#fff" />
      <path d="M32 12L6 26l26 14 26-14z" fill="#fff" />
      <path d="M58 26v16" />
      <circle cx={58} cy={44} r={3} fill={INK} />
    </Svg64>
  ),
  salary: ({ className }) => (
    <Svg64 className={className}>
      <rect x={6} y={16} width={52} height={32} rx={4} transform={SH} fill={YELLOW} stroke="none" />
      <rect x={6} y={16} width={52} height={32} rx={4} fill="#fff" />
      <circle cx={32} cy={32} r={8} fill={YELLOW} />
      <path d="M13 24h4M47 40h4" strokeWidth={3} />
    </Svg64>
  ),
  capital: ({ className }) => (
    <Svg64 className={className}>
      <rect x={8} y={22} width={48} height={32} rx={4} transform={SH} fill={YELLOW} stroke="none" />
      <path d="M24 22v-6a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v6" />
      <rect x={8} y={22} width={48} height={32} rx={4} fill="#fff" />
      <path d="M8 36h48" />
      <rect x={27} y={32} width={10} height={8} rx={2} fill={INK} />
    </Svg64>
  ),
  payroll: ({ className }) => (
    <Svg64 className={className}>
      <circle cx={42} cy={22} r={8} fill={YELLOW} />
      <path d="M30 52c0-9 5-16 12-16s14 7 14 16z" fill={YELLOW} />
      <circle cx={24} cy={24} r={8} fill="#fff" />
      <path d="M8 54c0-10 7-18 16-18s16 8 16 18z" fill="#fff" />
    </Svg64>
  ),
  supply: ({ className }) => (
    <Svg64 className={className}>
      <path d="M32 8L8 20v26l24 12 24-12V20z" transform={SH} fill={YELLOW} stroke="none" />
      <path d="M32 8L8 20v26l24 12 24-12V20z" fill="#fff" />
      <path d="M8 20l24 12 24-12M32 32v26" />
      <path d="M32 32L8 20l24-12 24 12z" fill={YELLOW} />
    </Svg64>
  ),
  govt: ({ className }) => (
    <Svg64 className={className}>
      <path d="M32 8L6 22h52z" transform={SH} fill={YELLOW} stroke="none" />
      <path d="M32 8L6 22h52z" fill="#fff" />
      <path d="M14 28v18M26 28v18M38 28v18M50 28v18" strokeWidth={4} />
      <rect x={8} y={50} width={48} height={7} rx={2} fill={INK} />
    </Svg64>
  ),
  oil: ({ className }) => (
    <Svg64 className={className}>
      <path d="M32 6C32 6 14 28 14 40a18 18 0 0 0 36 0C50 28 32 6 32 6z" transform={SH} fill={INK} stroke="none" />
      <path d="M32 6C32 6 14 28 14 40a18 18 0 0 0 36 0C50 28 32 6 32 6z" fill={YELLOW} />
      <path d="M24 42a8 8 0 0 0 8 8" strokeWidth={3} />
    </Svg64>
  ),
  bridge: ({ className }) => (
    <Svg64 className={className}>
      <path d="M10 44a22 22 0 0 1 44 0z" transform={SH} fill={YELLOW} stroke="none" />
      <path d="M10 44a22 22 0 0 1 44 0" fill="#fff" />
      <path d="M22 44V32M32 44V24M42 44V32" />
      <rect x={4} y={44} width={56} height={8} rx={2} fill={INK} />
    </Svg64>
  ),
  project: ({ className }) => (
    <Svg64 className={className}>
      <path d="M10 44a22 22 0 0 1 44 0z" transform={SH} fill={YELLOW} stroke="none" />
      <path d="M10 44a22 22 0 0 1 44 0z" fill={YELLOW} />
      <path d="M28 22h8v22" fill="#fff" />
      <rect x={6} y={44} width={52} height={8} rx={3} fill={INK} />
    </Svg64>
  ),
  vehicle: ({ className }) => (
    <Svg64 className={className}>
      <path d="M6 40l6-14a6 6 0 0 1 5.5-4h29a6 6 0 0 1 5.5 4l6 14v10H6z" transform={SH} fill={YELLOW} stroke="none" />
      <path d="M6 40l6-14a6 6 0 0 1 5.5-4h29a6 6 0 0 1 5.5 4l6 14v10H6z" fill="#fff" />
      <path d="M14 38l4-10h28l4 10z" fill={YELLOW} />
      <circle cx={18} cy={50} r={6} fill={INK} />
      <circle cx={46} cy={50} r={6} fill={INK} />
    </Svg64>
  ),
  equipment: ({ className }) => (
    <Svg64 className={className}>
      <circle cx={36} cy={36} r={20} transform="translate(0 0)" fill={YELLOW} stroke="none" />
      <circle cx={32} cy={32} r={22} strokeWidth={7} strokeDasharray="6.9 6.9" />
      <circle cx={32} cy={32} r={18} fill="#fff" />
      <circle cx={32} cy={32} r={7} fill={YELLOW} />
    </Svg64>
  ),
  medical: ({ className }) => (
    <Svg64 className={className}>
      <rect x={8} y={18} width={48} height={36} rx={6} transform={SH} fill={YELLOW} stroke="none" />
      <path d="M24 18v-4a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v4" />
      <rect x={8} y={18} width={48} height={36} rx={6} fill="#fff" />
      <path d="M32 26v20M22 36h20" stroke={INK} strokeWidth={5} />
    </Svg64>
  ),
  invoice: ({ className }) => (
    <Svg64 className={className}>
      <path d="M12 6h34v46l-5.67 5-5.66-5-5.67 5-5.67-5-5.66 5L12 52z" transform={SH} fill={YELLOW} stroke="none" />
      <path d="M12 6h34v46l-5.67 5-5.66-5-5.67 5-5.67-5-5.66 5L12 52z" fill="#fff" />
      <path d="M20 18h18M20 27h18M20 36h10" />
    </Svg64>
  ),
};

// No hidden fees: an itemised receipt stamped with a check
export function ReceiptIllustration({ className }: P) {
  const paper = 'M10 6h32v44l-5.33 5-5.33-5-5.33 5-5.33-5-5.33 5-5.34-5z';
  return (
    <Svg64 className={className}>
      <path d={paper} transform="translate(5 4)" fill={YELLOW} stroke="none" />
      <path d={paper} fill="#fff" />
      <path d="M17 17h16M17 25h20M17 33h11" />
      <circle cx={46} cy={44} r={11} fill={INK} />
      <path d="M40.5 44l4 4 7.5-8.5" stroke={YELLOW} strokeWidth={3.2} />
    </Svg64>
  );
}

// Fair rates: a coin with a percent sign
export function PercentIllustration({ className }: P) {
  return (
    <Svg64 className={className}>
      <circle cx={36} cy={37} r={22} fill={INK} stroke="none" />
      <circle cx={31} cy={32} r={22} fill={YELLOW} />
      <circle cx={23.5} cy={24.5} r={4.2} fill="#fff" />
      <circle cx={38.5} cy={39.5} r={4.2} fill="#fff" />
      <path d="M38 22L24 42" strokeWidth={3.2} />
      <path d="M9 12l3.5 3.5M16 6v5M5 21h5" strokeWidth={2} />
    </Svg64>
  );
}

// Less paperwork: a single light document, nothing piled up
export function DocumentIllustration({ className }: P) {
  const sheet = 'M14 6h24l12 12v40H14z';
  return (
    <Svg64 className={className}>
      <path d={sheet} transform="translate(5 4)" fill={YELLOW} stroke="none" />
      <path d={sheet} fill="#fff" />
      <path d="M38 6v12h12" fill={INK} />
      <path d="M21 30h22M21 38h22M21 46h13" />
      <circle cx={46} cy={47} r={9} fill={INK} />
      <path d="M41.5 47l3.2 3.2 5.8-6.7" stroke={YELLOW} strokeWidth={3} />
    </Svg64>
  );
}

// Fast decisions: a stopwatch with a filled quarter
export function StopwatchIllustration({ className }: P) {
  return (
    <Svg64 className={className}>
      <circle cx={36} cy={40} r={20} fill={INK} stroke="none" />
      <circle cx={32} cy={36} r={20} fill="#fff" />
      <path d="M32 36V20a16 16 0 0 1 14.9 21.5z" fill={YELLOW} strokeWidth={0} />
      <circle cx={32} cy={36} r={20} />
      <path d="M32 36V21" strokeWidth={3} />
      <rect x={27} y={6} width={10} height={6} rx={2} fill={YELLOW} />
      <path d="M32 12v4M50 17l4-4" />
    </Svg64>
  );
}

// About page: mission, vision and values in the same illustrated style.
export const ABOUT_ICONS: Record<string, (p: P) => ReactElement> = {
  // Mission: a flag planted on a hill
  mission: ({ className }) => (
    <Svg64 className={className}>
      <path d="M10 56h44" />
      <path d="M22 8v48" />
      <path d="M22 10h28l-7 9 7 9H22z" transform={SH} fill={YELLOW} stroke="none" />
      <path d="M22 10h28l-7 9 7 9H22z" fill={YELLOW} />
    </Svg64>
  ),
  // Vision: a target with an arrow
  vision: ({ className }) => (
    <Svg64 className={className}>
      <circle cx={36} cy={36} r={22} fill={INK} stroke="none" />
      <circle cx={32} cy={32} r={22} fill="#fff" />
      <circle cx={32} cy={32} r={14} fill={YELLOW} />
      <circle cx={32} cy={32} r={6} fill="#fff" />
      <path d="M32 32L52 12M46 12h6v6" strokeWidth={3} />
    </Svg64>
  ),
  // People first: two people
  people: ({ className }) => (
    <Svg64 className={className}>
      <circle cx={26} cy={22} r={9} transform={SH} fill={YELLOW} stroke="none" />
      <circle cx={26} cy={22} r={9} fill="#fff" />
      <path d="M8 54c0-11 8-18 18-18s18 7 18 18z" fill={YELLOW} />
      <circle cx={46} cy={20} r={6} fill="#fff" />
      <path d="M46 32c7 0 12 5 12 12" />
    </Svg64>
  ),
  // Integrity: a handshake-style shield with a check
  integrity: ({ className }) => {
    const shield = 'M32 6l20 8v16c0 14-9 23-20 28C21 53 12 44 12 30V14z';
    return (
      <Svg64 className={className}>
        <path d={shield} transform={SH} fill={YELLOW} stroke="none" />
        <path d={shield} fill="#fff" />
        <path d="M22 31l7 7 13-15" strokeWidth={3.5} />
      </Svg64>
    );
  },
  // Excellence: a star medal
  excellence: ({ className }) => (
    <Svg64 className={className}>
      <path d="M20 36l-6 22 12-6 6 6 4-14M44 36l6 22-12-6" fill="#fff" />
      <circle cx={36} cy={26} r={18} fill={INK} stroke="none" />
      <circle cx={32} cy={22} r={18} fill={YELLOW} />
      <path d="M32 12l3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2 1.2-6.8-5-4.9 6.9-1z" fill="#fff" />
    </Svg64>
  ),
  // Innovation: a light bulb
  innovation: ({ className }) => (
    <Svg64 className={className}>
      <circle cx={36} cy={26} r={18} fill={INK} stroke="none" />
      <path d="M32 6a18 18 0 0 0-8 33v7h16v-7a18 18 0 0 0-8-33z" fill={YELLOW} />
      <path d="M25 52h14M27 58h10" />
      <path d="M32 24v14" />
    </Svg64>
  ),
  // Customer centric: a heart in a speech bubble
  customer: ({ className }) => {
    const bubble = 'M8 10h48v32H30L18 54V42H8z';
    return (
      <Svg64 className={className}>
        <path d={bubble} transform={SH} fill={YELLOW} stroke="none" />
        <path d={bubble} fill="#fff" />
        <path d="M32 34c-9-6-11-11-8-15 3-3 7-2 8 1 1-3 5-4 8-1 3 4 1 9-8 15z" fill={YELLOW} />
      </Svg64>
    );
  },
  // Professionalism: a briefcase
  professionalism: ({ className }) => (
    <Svg64 className={className}>
      <path d="M24 18v-6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6" />
      <rect x={6} y={18} width={52} height={36} rx={5} transform={SH} fill={YELLOW} stroke="none" />
      <rect x={6} y={18} width={52} height={36} rx={5} fill="#fff" />
      <path d="M6 32h52" />
      <rect x={27} y={28} width={10} height={9} rx={2} fill={YELLOW} />
    </Svg64>
  ),
};

// Contact page: phone, email and location in the same illustrated style.
export const CONTACT_ICONS: Record<string, (p: P) => ReactElement> = {
  phone: ({ className }) => {
    const body = 'M20 6h24a4 4 0 0 1 4 4v44a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z';
    return (
      <Svg64 className={className}>
        <path d={body} transform={SH} fill={YELLOW} stroke="none" />
        <path d={body} fill="#fff" />
        <path d="M16 16h32M16 46h32" />
        <circle cx={32} cy={52} r={1.6} fill={INK} stroke="none" />
        <path d="M27 11h10" />
        <path d="M26 31c0-2 1.5-3 3-3l2 4-2 1.5c1 2.5 2.5 4 5 5l1.5-2 4 2c0 1.5-1 3-3 3-6 0-10.5-4.500-10.5-10.5z" fill={YELLOW} strokeWidth={2} />
      </Svg64>
    );
  },
  mail: ({ className }) => (
    <Svg64 className={className}>
      <rect x={6} y={14} width={52} height={38} rx={5} transform={SH} fill={YELLOW} stroke="none" />
      <rect x={6} y={14} width={52} height={38} rx={5} fill="#fff" />
      <path d="M8 18l24 18 24-18" fill={YELLOW} />
    </Svg64>
  ),
  pin: ({ className }) => {
    const pin = 'M32 58S14 40 14 26a18 18 0 0 1 36 0c0 14-18 32-18 32z';
    return (
      <Svg64 className={className}>
        <path d={pin} transform={SH} fill={YELLOW} stroke="none" />
        <path d={pin} fill="#fff" />
        <circle cx={32} cy={26} r={7} fill={YELLOW} />
      </Svg64>
    );
  },
};

// Dedicated account officer: a chat bubble with a smile
export function ChatIllustration({ className }: P) {
  const bubble = 'M8 10h48v32H30L18 54V42H8z';
  return (
    <Svg64 className={className}>
      <path d={bubble} transform={SH} fill={YELLOW} stroke="none" />
      <path d={bubble} fill="#fff" />
      <circle cx={22} cy={25} r={2.2} fill={INK} stroke="none" />
      <circle cx={32} cy={25} r={2.2} fill={INK} stroke="none" />
      <circle cx={42} cy={25} r={2.2} fill={INK} stroke="none" />
    </Svg64>
  );
}
