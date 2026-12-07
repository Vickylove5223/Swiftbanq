'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { DocumentIllustration, ChatIllustration } from '@/components/ServiceIcons';

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ApplyModal({ isOpen, onClose }: ApplyModalProps) {
  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex overflow-y-auto p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal panel: white card with the brand-yellow card stacked behind it */}
      <div className="relative isolate w-full max-w-xl z-10 pt-4 m-auto text-left">
        <div className="absolute top-0 inset-x-6 sm:inset-x-8 h-full -z-10 rounded-[2.5rem] border border-brand-dark bg-brand-yellow" aria-hidden="true" />
        <div className="relative rounded-[2rem] border border-gray-300 bg-white p-6 sm:p-8 shadow-2xl">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 hover:bg-brand-gray transition-colors text-brand-dark"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Heading */}
          <div className="mb-8 pr-12">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase mb-5">
              Apply
            </span>
            <h2
              id="apply-modal-title"
              className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight leading-[1.05] text-brand-dark mb-3"
            >
              How would you like to apply?
            </h2>
            <p className="text-gray-600 text-lg sm:text-xl font-medium leading-snug">
              Choose the option that works best for you.
            </p>
          </div>

          {/* Options */}
          <div className="overflow-hidden rounded-3xl border border-gray-300">
            <div className="-mb-px">
              <Link
                href="/apply"
                onClick={onClose}
                className="group flex items-center gap-5 p-5 sm:p-6 border-b border-gray-300 bg-white hover:bg-brand-gray transition-colors"
              >
                <DocumentIllustration className="w-16 h-16 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-heading font-extrabold text-brand-dark text-xl sm:text-2xl leading-tight">Fill application form</p>
                  <p className="text-gray-600 text-base sm:text-lg font-medium leading-snug mt-1">Complete our quick online form and we&apos;ll get back to you.</p>
                </div>
                <span className="shrink-0 w-10 h-10 rounded-full bg-brand-dark text-brand-yellow flex items-center justify-center text-lg group-hover:translate-x-0.5 transition-transform">→</span>
              </Link>

              <a
                href="https://wa.me/2347086429380?text=Hi%20Swiftbanq!%20I%27d%20like%20to%20apply%20for%20a%20loan%20and%20speak%20with%20a%20Dedicated%20Account%20Officer.%20Could%20you%20please%20assist%20me%3F"
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="group flex items-center gap-5 p-5 sm:p-6 border-b border-gray-300 bg-white hover:bg-brand-gray transition-colors"
              >
                <ChatIllustration className="w-16 h-16 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-heading font-extrabold text-brand-dark text-xl sm:text-2xl leading-tight">Dedicated account officer</p>
                  <p className="text-gray-600 text-base sm:text-lg font-medium leading-snug mt-1">Chat directly with an officer on WhatsApp for personalised help.</p>
                </div>
                <span className="shrink-0 w-10 h-10 rounded-full bg-brand-dark text-brand-yellow flex items-center justify-center text-lg group-hover:translate-x-0.5 transition-transform">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
