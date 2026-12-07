/** Footer mark. The SwiftBanq brand mark (yellow + white), shared by every page. */
export function FooterBrandMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120.2 154.61" className={className} aria-hidden="true">
      <polygon fill="#FFF500" points="88.48,33.82 88.48,0 32.07,30.6 26.14,33.82 0,48 0.01,48 32.07,65.08 32.11,65.08 62.92,48" />
      <polygon fill="#FFF500" points="32.1,120.8 32.93,154.61 88.57,122.62 94.43,119.26 120.2,104.44 87.72,88.15 87.68,88.15 57.3,105.99" />
      <polygon fill="#ffffff" points="30.76,68.84 0,51.59 0,72.63 0,85.13 30.76,101.86 59.81,85.13 37.53,72.63" />
      <polygon fill="#ffffff" points="88.94,84.37 120.11,100.85 119.59,79.81 119.28,67.32 88.12,51.35 59.49,68.8 82.07,80.74" />
    </svg>
  );
}
