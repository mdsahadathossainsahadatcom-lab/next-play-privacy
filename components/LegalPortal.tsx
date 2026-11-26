'use client';

import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ChevronRight, FileText, Home, Languages, ShieldCheck, Trash2} from 'lucide-react';
import {LegalTabId} from '@/lib/legal-content';
import {Language} from '@/lib/legal-content-bn';
import {
  BreadcrumbItem,
  buildBreadcrumbTrail,
  getDocumentById,
  getLocalizedPortalContent,
  getTabHash,
  resolveTabFromHash,
  triggerPrintDocument,
} from '@/lib/portal-utils';
import {AppShowcaseCarousel} from './AppShowcaseCarousel';
import {FaqSection} from './FaqSection';
import {Header} from './Header';
import {LegalDocumentView} from './LegalDocumentView';
import {SupportContactCard} from './SupportContactCard';

const TAB_ICONS: Record<LegalTabId, typeof ShieldCheck> = {
  privacy: ShieldCheck,
  terms: FileText,
  deletion: Trash2,
};

export function LegalPortal() {
  const [activeTab, setActiveTab] = useState<LegalTabId>('privacy');
  const [language, setLanguage] = useState<Language>('en');
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const syncFromUrl = () => {
      const source = window.location.hash || window.location.search;
      if (source) {
        setActiveTab(resolveTabFromHash(source));
      }
    };

    syncFromUrl();
    window.addEventListener('hashchange', syncFromUrl);
    return () => window.removeEventListener('hashchange', syncFromUrl);
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  const {copy, documents, faqs, faqCategories, screenshots} =
    getLocalizedPortalContent(language);
  const activeDocument = getDocumentById(activeTab, documents);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sectionIds = activeDocument.sections.map((s) => s.id);
    const visibleIds = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.getAttribute('id');
          if (!id) continue;
          if (entry.isIntersecting) {
            visibleIds.add(id);
          } else {
            visibleIds.delete(id);
          }
        }

        const firstVisible = sectionIds.find((id) => visibleIds.has(id));
        if (firstVisible) {
          setActiveSectionId(firstVisible);
        } else if (typeof window !== 'undefined' && window.scrollY < 160) {
          setActiveSectionId(null);
        }
      },
      {rootMargin: '-18% 0px -65% 0px', threshold: 0.01},
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, [activeDocument]);

  const handleSelectTab = (tabId: LegalTabId, scrollToTop = false) => {
    setActiveTab(tabId);
    setActiveSectionId(null);
    if (typeof window !== 'undefined') {
      const nextHash = getTabHash(tabId);
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
      if (scrollToTop) {
        window.scrollTo({top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth'});
      }
    }
  };

  const handleBreadcrumbClick = (item: BreadcrumbItem) => {
    if (item.targetType === 'home') {
      handleSelectTab('privacy', true);
      return;
    }
    if (item.targetType === 'portal') {
      setActiveSectionId(null);
      if (typeof window !== 'undefined') {
        window.scrollTo({top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth'});
      }
      return;
    }
    if (item.targetType === 'document') {
      setActiveSectionId(null);
      const docEl = document.getElementById(`panel-${activeDocument.id}`);
      docEl?.scrollIntoView({behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start'});
      return;
    }
    if (item.targetType === 'section' && item.targetId) {
      const secEl = document.getElementById(item.targetId);
      secEl?.scrollIntoView({behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start'});
    }
  };

  const breadcrumbItems = buildBreadcrumbTrail(activeDocument, copy, activeSectionId);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-700">
      <Header
        onLogoClick={() => handleSelectTab('privacy', true)}
        onPrintClick={() => triggerPrintDocument(activeDocument)}
        subtitle={copy.headerSubtitle}
        effectiveLabel={copy.effectiveBadge}
        printLabel={copy.printButton}
        printAriaLabel={copy.printAriaLabel}
      />

      {/* Hero Banner, Breadcrumb, Language Toggle & Tab Switcher */}
      <section className="print:hidden bg-gradient-to-b from-sky-50 via-white to-sky-50/40 border-b border-sky-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 pb-8 sm:pt-7 sm:pb-10 space-y-5 sm:space-y-6">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label={copy.breadcrumbAria}
            data-testid="portal-breadcrumb"
            className="pb-1 border-b border-sky-100/80"
          >
            <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] text-slate-600 pb-2.5">
              {breadcrumbItems.map((item, idx) => (
                <li key={item.id} className="inline-flex items-center gap-1.5 min-w-0">
                  {idx > 0 && (
                    <ChevronRight
                      className="w-3.5 h-3.5 text-slate-400 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  {item.isCurrent ? (
                    <span
                      aria-current="page"
                      className="font-semibold text-sky-700 truncate max-w-[220px] sm:max-w-none"
                    >
                      {item.label}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleBreadcrumbClick(item)}
                      className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-sky-700 transition-colors rounded-md px-1 py-0.5 -mx-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                    >
                      {item.targetType === 'home' && (
                        <Home className="w-3.5 h-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                      )}
                      <span>{item.label}</span>
                    </button>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* Top Row: Eyebrow & English / Bengali Language Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs sm:text-sm font-semibold text-sky-700">
              {copy.heroEyebrow}
            </p>

            <div
              role="group"
              aria-label="Select portal language"
              data-testid="language-switcher"
              className="inline-flex items-center gap-1 bg-white p-1 rounded-xl border border-sky-200 shadow-xs shrink-0"
            >
              <span className="pl-2 pr-1 text-sky-600 flex items-center" aria-hidden="true">
                <Languages className="w-4 h-4" />
              </span>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  language === 'en'
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-700 hover:text-sky-700 hover:bg-sky-50'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('bn')}
                aria-pressed={language === 'bn'}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  language === 'bn'
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-700 hover:text-sky-700 hover:bg-sky-50'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          <div className="space-y-3 max-w-2xl">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-900 text-balance leading-[1.15]">
              {copy.heroTitle}
            </h1>
            <p className="text-[16px] sm:text-[17px] text-slate-600 leading-relaxed">
              {copy.heroSubtitlePrefix}{' '}
              <strong className="font-semibold text-slate-900">{copy.heroAppName}</strong>{' '}
              {copy.heroSubtitleSuffix}
            </p>
          </div>

          {/* Interactive Pill-Shaped Tab Switcher */}
          <div className="pt-1">
            <div
              role="tablist"
              aria-label={copy.tabListAria}
              className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1.5 bg-sky-50 p-1.5 rounded-xl border border-sky-100 max-w-full"
            >
              {documents.map((doc) => {
                const isActive = activeTab === doc.id;
                const Icon = TAB_ICONS[doc.id];
                return (
                  <button
                    key={doc.id}
                    id={`tab-${doc.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`panel-${doc.id}`}
                    onClick={() => handleSelectTab(doc.id)}
                    className={`inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                      isActive
                        ? 'bg-sky-600 text-white shadow-sm'
                        : 'text-slate-700 hover:text-sky-700 hover:bg-white/80'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{doc.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Legal Document Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10 print:max-w-none print:px-0 print:py-0 print:space-y-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${language}-${activeDocument.id}`}
            initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            exit={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: -6}}
            transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
          >
            <LegalDocumentView
              document={activeDocument}
              copy={copy}
              onSectionSelect={(sectionId) => setActiveSectionId(sectionId)}
            />
          </motion.div>
        </AnimatePresence>

        <div className="space-y-10 print:hidden">
          <AppShowcaseCarousel screenshots={screenshots} copy={copy} />

          <FaqSection
            onNavigateTab={(tabId) => handleSelectTab(tabId, true)}
            items={faqs}
            categories={faqCategories}
            copy={copy}
          />

          <SupportContactCard copy={copy} />
        </div>
      </main>

      {/* Clean Footer */}
      <footer className="print:hidden border-t border-sky-100 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>{copy.footerCopyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            {documents.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => handleSelectTab(doc.id, true)}
                className={`text-sm font-medium transition-colors whitespace-nowrap hover:text-sky-600 ${
                  activeTab === doc.id ? 'text-sky-600' : 'text-slate-600'
                }`}
              >
                {doc.tabLabel}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
