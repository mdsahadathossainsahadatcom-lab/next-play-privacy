'use client';

import {useState} from 'react';
import {Play, Printer} from 'lucide-react';
import {EFFECTIVE_DATE_SHORT} from '@/lib/legal-content';

interface HeaderProps {
  onLogoClick: () => void;
  onPrintClick?: () => void;
  subtitle?: string;
  effectiveLabel?: string;
  printLabel?: string;
  printAriaLabel?: string;
}

export function Header({
  onLogoClick,
  onPrintClick,
  subtitle = 'by Next Play Studio',
  effectiveLabel = `Effective: ${EFFECTIVE_DATE_SHORT}`,
  printLabel = 'Print / PDF',
  printAriaLabel = 'Download as PDF or print the current legal document',
}: HeaderProps) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/90 backdrop-blur-md border-b border-sky-100 print:hidden">
      <div className="max-w-4xl mx-auto h-full px-3.5 sm:px-6 flex items-center justify-between gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onLogoClick}
          className="flex items-center gap-2.5 sm:gap-3 text-left group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 rounded-xl min-w-0"
          aria-label="Next Play Legal and Privacy Center Home"
        >
          <span
            className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center shadow-sm shrink-0 bg-white border border-sky-100"
            aria-hidden="true"
          >
            {logoFailed ? (
              <Play className="w-4 h-4 text-sky-600 fill-sky-600" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="./assets/aistudio/1795687299010_acdba807.jpg"
                alt=""
                width={36}
                height={36}
                referrerPolicy="no-referrer"
                onError={() => setLogoFailed(true)}
                className="w-full h-full object-cover scale-[1.22]"
              />
            )}
          </span>
          <span className="flex flex-col leading-tight min-w-0">
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
              Next Play
            </span>
            <span className="text-[11px] sm:text-xs font-medium text-slate-500 whitespace-nowrap truncate">
              {subtitle}
            </span>
          </span>
        </button>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-semibold whitespace-nowrap">
            {effectiveLabel}
          </span>

          {onPrintClick && (
            <button
              type="button"
              onClick={onPrintClick}
              aria-label={printAriaLabel}
              title={printAriaLabel}
              data-testid="print-document-button"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[38px] px-3 sm:px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 active:bg-sky-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{printLabel}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}


