'use client';

import {useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ArrowUpRight, ChevronDown, HelpCircle} from 'lucide-react';
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  FaqFilterCategory,
  FaqItem,
  LegalTabId,
} from '@/lib/legal-content';
import {PORTAL_COPY_EN, PortalCopy} from '@/lib/legal-content-bn';
import {filterFaqItems} from '@/lib/portal-utils';

interface FaqSectionProps {
  onNavigateTab: (tabId: LegalTabId) => void;
  items?: readonly FaqItem[];
  categories?: readonly {id: FaqFilterCategory; label: string}[];
  copy?: PortalCopy;
}

export function FaqSection({
  onNavigateTab,
  items = FAQ_ITEMS,
  categories = FAQ_CATEGORIES,
  copy = PORTAL_COPY_EN,
}: FaqSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FaqFilterCategory>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>(items[0]?.id ?? null);
  const shouldReduceMotion = useReducedMotion();

  const visibleItems = filterFaqItems(items, selectedCategory);

  const handleCategoryChange = (category: FaqFilterCategory) => {
    setSelectedCategory(category);
    const nextItems = filterFaqItems(items, category);
    if (nextItems.length > 0 && !nextItems.some((item) => item.id === openFaqId)) {
      setOpenFaqId(nextItems[0].id);
    }
  };

  const toggleItem = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq-section"
      aria-labelledby="faq-heading"
      className="space-y-6 pt-2"
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700">
            <HelpCircle className="w-4 h-4 text-sky-600 shrink-0" aria-hidden="true" />
            <span>{copy.faqEyebrow}</span>
          </div>
          <h2
            id="faq-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
          >
            {copy.faqTitle}
          </h2>
          <p className="text-[16px] text-slate-600 leading-relaxed">
            {copy.faqSubtitle}
          </p>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div
        role="group"
        aria-label="Filter frequently asked questions by topic"
        className="flex flex-wrap items-center gap-2"
      >
        {categories.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => handleCategoryChange(category.id)}
              aria-pressed={isSelected}
              className={`min-h-[40px] px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                isSelected
                  ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                  : 'bg-sky-50/70 text-sky-800 border-sky-200 hover:bg-sky-100/80'
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Accordion List */}
      <div className="space-y-3" data-testid="faq-list">
        {visibleItems.map((item) => {
          const isOpen = openFaqId === item.id;
          const panelId = `faq-panel-${item.id}`;
          const buttonId = `faq-button-${item.id}`;

          return (
            <div
              key={item.id}
              className={`rounded-2xl border transition-colors ${
                isOpen
                  ? 'bg-sky-50/40 border-sky-200'
                  : 'bg-white border-sky-100 hover:border-sky-200'
              }`}
            >
              <h3 className="m-0">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full text-left px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                >
                  <span className="space-y-1 min-w-0">
                    <span className="block text-xs font-medium text-sky-700">
                      {item.categoryLabel}
                    </span>
                    <span className="block font-display text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {item.question}
                    </span>
                  </span>
                  <span
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-sky-600 border-sky-600 text-white'
                        : 'bg-sky-50 border-sky-100 text-sky-700'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, height: 0}}
                    animate={{opacity: 1, height: 'auto'}}
                    exit={shouldReduceMotion ? {opacity: 0} : {opacity: 0, height: 0}}
                    transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 space-y-3 border-t border-sky-100/80">
                      <p className="text-[15px] sm:text-[16px] text-slate-700 leading-relaxed pt-3 [overflow-wrap:anywhere]">
                        {item.answer}
                      </p>
                      {item.relatedTab && (
                        <div>
                          <button
                            type="button"
                            onClick={() => onNavigateTab(item.relatedTab!)}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-600 transition-colors"
                          >
                            <span>{copy.relatedTabLabels[item.relatedTab]}</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
