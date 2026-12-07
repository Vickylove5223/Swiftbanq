'use client';

import { useState } from 'react';
import { ApplyModal } from '@/components/ApplyModal';

interface ApplyNowButtonProps {
  variant?: 'yellow' | 'dark';
  className?: string;
  children?: React.ReactNode;
  /** Optional size override for the arrow badge (defaults to the small badge). */
  iconClassName?: string;
}

export function ApplyNowButton({ variant = 'yellow', className, children, iconClassName = 'w-5 h-5 text-xs' }: ApplyNowButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const defaultClass = 'px-6 py-3 rounded-full bg-brand-yellow text-brand-dark font-bold hover:bg-brand-yellow/90 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto text-sm group';

  return (
    <>
      <button onClick={() => setIsOpen(true)} className={className ?? defaultClass}>
        {children ?? (
          <>
            Apply Now
            <span className={`bg-brand-dark text-brand-yellow ${iconClassName} flex items-center justify-center rounded-full transition-colors border border-transparent group-hover:bg-brand-dark/80`}>→</span>
          </>
        )}
      </button>
      <ApplyModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
