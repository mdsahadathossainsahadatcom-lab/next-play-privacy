'use client';

import {useEffect, useRef, useState} from 'react';
import {Check, Copy, Mail} from 'lucide-react';
import {SUPPORT_EMAIL} from '@/lib/legal-content';
import {PORTAL_COPY_EN, PortalCopy} from '@/lib/legal-content-bn';
import {buildMailtoUrl, copyTextWithFallback} from '@/lib/portal-utils';

interface SupportContactCardProps {
  copy?: PortalCopy;
}

export function SupportContactCard({copy = PORTAL_COPY_EN}: SupportContactCardProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    await copyTextWithFallback(SUPPORT_EMAIL);
    setCopied(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  return (
    <section
      aria-labelledby="support-contact-heading"
      className="bg-sky-50 border border-sky-200 rounded-2xl p-5 sm:p-8"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-semibold tracking-wide text-sky-700">
            {copy.contactEyebrow}
          </p>
          <h2
            id="support-contact-heading"
            className="font-display text-xl sm:text-2xl font-bold text-slate-900"
          >
            {copy.contactTitle}
          </h2>
          <p className="text-slate-700 text-[16px] leading-relaxed">
            {copy.contactDescription}{' '}
            <span className="font-semibold text-slate-900 sm:whitespace-nowrap [overflow-wrap:anywhere]">
              {SUPPORT_EMAIL}
            </span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 active:bg-sky-700 text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            aria-live="polite"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>{copy.copiedButton}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>{copy.copyEmailButton}</span>
              </>
            )}
          </button>

          <a
            href={buildMailtoUrl(SUPPORT_EMAIL, copy.emailInquirySubject)}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-white hover:bg-sky-100/60 text-sky-700 border border-sky-200 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>{copy.emailSupportButton}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
