'use client';

import {useState} from 'react';
import {
  Check,
  Clock,
  Copy,
  Mail,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {DeletionMethod, LegalDocument, SUPPORT_EMAIL} from '@/lib/legal-content';
import {PORTAL_COPY_EN, PortalCopy} from '@/lib/legal-content-bn';
import {buildDeletionMailtoUrl, copyTextWithFallback} from '@/lib/portal-utils';

interface LegalDocumentViewProps {
  document: LegalDocument;
  copy?: PortalCopy;
  onSectionSelect?: (sectionId: string) => void;
}

function DeletionMethodCard({
  method,
  copy = PORTAL_COPY_EN,
}: {
  method: DeletionMethod;
  copy?: PortalCopy;
}) {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = async (email: string) => {
    await copyTextWithFallback(email);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  const isEmailMethod = Boolean(method.emailAddress);

  return (
    <div className="print-avoid-break bg-sky-50/70 border border-sky-200 rounded-2xl p-4 sm:p-6 flex flex-col justify-between gap-5">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-semibold text-sky-700">{method.badge}</p>
            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              {method.title}
            </h3>
          </div>
          <span
            className="w-10 h-10 rounded-xl bg-white border border-sky-200 text-sky-600 flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            {isEmailMethod ? <Mail className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
          </span>
        </div>

        <p className="text-[15px] text-slate-700 leading-relaxed">{method.summary}</p>

        <ol className="space-y-3 pt-1">
          {method.steps.map((step, index) => (
            <li
              key={step}
              className="flex items-start gap-2.5 sm:gap-3 text-[15px] sm:text-[16px] text-slate-700 leading-relaxed"
            >
              <span className="w-6 h-6 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                {index + 1}
              </span>
              <span className="break-words min-w-0 [overflow-wrap:anywhere]">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="pt-4 border-t border-sky-200/80 space-y-3">
        {method.turnaround && (
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-800">
            <Clock className="w-4 h-4 text-sky-600 shrink-0" aria-hidden="true" />
            <span>{method.turnaround}</span>
          </div>
        )}

        {method.emailAddress && (
          <div className="flex flex-wrap items-center gap-2.5 pt-1 print:hidden">
            <a
              href={buildDeletionMailtoUrl()}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{copy.composeDeletionEmail}</span>
            </a>
            <button
              type="button"
              onClick={() => handleCopyAddress(method.emailAddress!)}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-3.5 py-2 rounded-xl bg-white hover:bg-sky-100/70 text-sky-700 border border-sky-200 text-sm font-semibold transition-colors whitespace-nowrap"
              aria-live="polite"
            >
              {copiedAddress ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.emailCopied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.copyDeletionEmail}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function LegalDocumentView({
  document,
  copy = PORTAL_COPY_EN,
  onSectionSelect,
}: LegalDocumentViewProps) {
  const scrollToSection = (sectionId: string) => {
    onSectionSelect?.(sectionId);
    const target = window.document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <article
      id={`panel-${document.id}`}
      role="tabpanel"
      aria-labelledby={`tab-${document.id}`}
      className="space-y-8"
    >
      {/* Document Header */}
      <div className="print-avoid-break space-y-3 pb-6 border-b border-sky-100 print:border-slate-300">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span>Next Play</span>
            <span aria-hidden="true">·</span>
            <span>Next Play Studio</span>
            <span aria-hidden="true">·</span>
            <span>{copy.effectiveWord} {document.effectiveDate}</span>
          </div>

          <div
            data-testid="last-updated-timestamp"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 border border-sky-100 text-xs font-medium text-sky-800"
          >
            <Clock className="w-3.5 h-3.5 text-sky-600 shrink-0" aria-hidden="true" />
            <span>{copy.lastUpdatedLabel}:</span>
            <time dateTime={document.lastUpdatedIso} className="font-semibold text-slate-900">
              {document.lastUpdated}
            </time>
          </div>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          {document.documentTitle}
        </h2>
        <p className="text-[16px] sm:text-[17px] text-slate-600 leading-relaxed max-w-3xl">
          {document.subtitle}
        </p>
      </div>

      {/* Quick Section Navigation (Table of Contents) */}
      <nav
        aria-label={`${document.documentTitle} — ${copy.tocLabel}`}
        className="print:hidden bg-sky-50/70 border border-sky-100 rounded-2xl p-4 sm:p-5 space-y-3"
      >
        <p className="text-xs font-semibold text-sky-800 tracking-wide">
          {copy.tocLabel}
        </p>
        <div className="flex flex-wrap gap-2">
          {document.sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(section.id);
              }}
              className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white border border-sky-200 text-sky-700 hover:bg-sky-600 hover:text-white hover:border-sky-600 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              {section.shortTitle}
            </a>
          ))}
        </div>
      </nav>

      {/* Numbered Legal Sections */}
      <div className="space-y-6">
        {document.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-heading`}
            className="print-section scroll-mt-24 bg-white border border-sky-100 rounded-2xl p-5 sm:p-8 print:p-4 space-y-4"
          >
            <h3
              id={`${section.id}-heading`}
              className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
            >
              {section.title}
            </h3>

            <div className="space-y-4">
              {section.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[16px] sm:text-[17px] text-slate-700 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {section.listItems && section.listItems.length > 0 && (
              <div className="pt-2 space-y-3">
                {section.listTitle && (
                  <p className="text-sm font-semibold text-slate-900">{section.listTitle}</p>
                )}
                <ul className="space-y-3 bg-sky-50/50 border border-sky-100 rounded-xl p-4 sm:p-5">
                  {section.listItems.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-[15px] sm:text-[16px] text-slate-700 leading-relaxed"
                    >
                      <span
                        className="w-2 h-2 rounded-full bg-sky-500 mt-2.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {item.label && (
                          <strong className="font-semibold text-slate-900">
                            {item.label}:{' '}
                          </strong>
                        )}
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {section.callout && (
              <div
                className={`print-avoid-break rounded-xl p-5 border flex items-start gap-3.5 ${
                  section.callout.tone === 'alert'
                    ? 'bg-sky-50 border-sky-200'
                    : 'bg-sky-50 border-sky-200'
                }`}
              >
                <span
                  className="w-9 h-9 rounded-lg bg-white border border-sky-200 text-sky-600 flex items-center justify-center shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  {section.callout.tone === 'alert' ? (
                    <ShieldAlert className="w-5 h-5" />
                  ) : (
                    <ShieldCheck className="w-5 h-5" />
                  )}
                </span>
                <div className="space-y-1">
                  <p className="font-display text-sm font-bold text-slate-900">
                    {section.callout.title}
                  </p>
                  <p className="text-[15px] sm:text-[16px] font-semibold text-sky-900 leading-relaxed">
                    {section.callout.body}
                  </p>
                </div>
              </div>
            )}

            {section.deletionMethods && section.deletionMethods.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                {section.deletionMethods.map((method) => (
                  <DeletionMethodCard key={method.id} method={method} copy={copy} />
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Print-only official publisher footer */}
      <footer className="hidden print:block pt-4 border-t border-slate-300 text-xs text-slate-600 space-y-1">
        <p className="font-semibold text-slate-900">
          Next Play · Next Play Studio · {copy.effectiveWord} {document.effectiveDate} ·{' '}
          {copy.lastUpdatedLabel}: {document.lastUpdated}
        </p>
        <p>
          {copy.contactTitle}: {SUPPORT_EMAIL}
        </p>
      </footer>
    </article>
  );
}
