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
      className="fixed inset-0 z-[200] flex overflow-y-auto p-3 sm:p-6"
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
      <div className="relative isolate w-full max-w-[34rem] z-10 pt-4 m-auto text-left">
        <div className="absolute top-0 inset-x-6 sm:inset-x-8 h-full -z-10 rounded-[2.5rem] border border-brand-dark bg-brand-yellow" aria-hidden="true" />
        <div className="relative rounded-[2rem] border border-gray-300 bg-white p-5 min-[400px]:p-6 sm:p-8 shadow-2xl">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full border border-gray-300 hover:bg-brand-gray transition-colors text-brand-dark"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Heading */}
          <div className="mb-6 sm:mb-8 pr-10 sm:pr-12">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-black text-sm font-medium tracking-wide text-black uppercase mb-5">
              Apply
            </span>
            <h2
              id="apply-modal-title"
              className="text-[1.75rem] min-[400px]:text-3xl sm:text-5xl font-heading font-extrabold tracking-tight leading-[1.05] text-brand-dark"
            >
              How would you like to apply?
            </h2>
          </div>

          {/* Options */}
          <div className="overflow-hidden rounded-3xl border border-gray-300">
            <div className="-mb-px">
              <Link
                href="/apply"
                onClick={onClose}
                className="group flex flex-col items-start gap-3 sm:gap-4 p-4 sm:p-6 border-b border-gray-300 bg-white hover:bg-brand-gray transition-colors"
              >
                <DocumentIllustration className="w-12 h-12 sm:w-16 sm:h-16 shrink-0" />
                <div className="flex-1 min-w-0 w-full">
                  <p className="font-heading font-extrabold text-brand-dark text-lg sm:text-2xl leading-tight">Fill application form</p>
                  <p className="text-gray-600 text-sm sm:text-lg font-medium leading-snug mt-1">Complete our quick online form and we&apos;ll get back to you.</p>
                </div>
                <span className="shrink-0 inline-flex items-center gap-3 rounded-full bg-brand-yellow pl-5 pr-1.5 py-1.5 text-base sm:text-lg font-bold text-brand-dark">Fill the form<span className="bg-brand-dark text-brand-yellow w-8 h-8 text-lg flex items-center justify-center rounded-full group-hover:translate-x-0.5 transition-transform">→</span></span>
              </Link>

              <a
                href="https://wa.me/2347086429380?text=Hi%20Swiftbanq!%20I%27d%20like%20to%20apply%20for%20a%20loan%20and%20speak%20with%20a%20Dedicated%20Account%20Officer.%20Could%20you%20please%20assist%20me%3F"
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="group flex flex-col items-start gap-3 sm:gap-4 p-4 sm:p-6 border-b border-gray-300 bg-white hover:bg-brand-gray transition-colors"
              >
                <ChatIllustration className="w-12 h-12 sm:w-16 sm:h-16 shrink-0" />
                <div className="flex-1 min-w-0 w-full">
                  <p className="font-heading font-extrabold text-brand-dark text-lg sm:text-2xl leading-tight">Dedicated account officer</p>
                  <p className="text-gray-600 text-sm sm:text-lg font-medium leading-snug mt-1">Chat directly with an officer on WhatsApp for personalised help.</p>
                </div>
                <span className="shrink-0 inline-flex items-center gap-3 rounded-full bg-brand-yellow pl-5 pr-1.5 py-1.5 text-base sm:text-lg font-bold text-brand-dark">Chat on WhatsApp<span className="bg-brand-dark text-brand-yellow w-8 h-8 text-lg flex items-center justify-center rounded-full group-hover:translate-x-0.5 transition-transform">→</span></span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
