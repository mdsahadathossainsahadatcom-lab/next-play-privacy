'use client';

import {useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ChevronLeft, ChevronRight, Eye, EyeOff, Smartphone} from 'lucide-react';
import {APP_SCREENSHOTS, AppScreenshot} from '@/lib/legal-content';
import {PORTAL_COPY_EN, PortalCopy} from '@/lib/legal-content-bn';
import {getNextScreenshotIndex, getPrevScreenshotIndex} from '@/lib/portal-utils';

interface AppShowcaseCarouselProps {
  screenshots?: readonly AppScreenshot[];
  copy?: PortalCopy;
}

export function AppShowcaseCarousel({
  screenshots = APP_SCREENSHOTS,
  copy = PORTAL_COPY_EN,
}: AppShowcaseCarouselProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  const total = screenshots.length;
  const activeScreen = screenshots[activeIndex] ?? screenshots[0];
  const hasImageFailed = Boolean(failedSrcs[activeScreen.src]);

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => getNextScreenshotIndex(prev, total));
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => getPrevScreenshotIndex(prev, total));
  };

  const handleSelectIndex = (index: number) => {
    setDirection(index >= activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const handleImageError = (src: string) => {
    setFailedSrcs((prev) => (prev[src] ? prev : {...prev, [src]: true}));
  };

  return (
    <section
      id="app-preview-section"
      aria-labelledby="app-preview-heading"
      className="scroll-mt-24 bg-white border border-sky-100 rounded-2xl p-4 sm:p-8 space-y-6"
    >
      {/* Header Row with Collapse / Expand Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700">
            <Smartphone className="w-4 h-4 text-sky-600 shrink-0" aria-hidden="true" />
            <span>{copy.appPreviewEyebrow}</span>
          </div>
          <h2
            id="app-preview-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
          >
            {copy.appPreviewTitle}
          </h2>
          <p className="text-[15px] sm:text-[16px] text-slate-600 leading-relaxed">
            {copy.appPreviewSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="app-preview-stage"
          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          {isOpen ? (
            <>
              <EyeOff className="w-4 h-4" aria-hidden="true" />
              <span>{copy.hideScreenshots}</span>
            </>
          ) : (
            <>
              <Eye className="w-4 h-4" aria-hidden="true" />
              <span>
                {copy.viewScreenshots} ({total})
              </span>
            </>
          )}
        </button>
      </div>

      {/* Single-Screenshot Interactive Stage */}
      {isOpen && (
        <div
          id="app-preview-stage"
          className="bg-sky-50/60 border border-sky-100 rounded-2xl p-4 sm:p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] items-center gap-6 sm:gap-8">
            {/* Phone Screenshot Frame (1 image at a time) */}
            <div className="w-full max-w-[280px] mx-auto">
              <div className="relative aspect-[9/19.2] w-full rounded-2xl bg-white border border-sky-200 shadow-sm overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeScreen.id}
                    initial={
                      shouldReduceMotion
                        ? {opacity: 1}
                        : {opacity: 0, x: direction * 20}
                    }
                    animate={{opacity: 1, x: 0}}
                    exit={
                      shouldReduceMotion
                        ? {opacity: 0}
                        : {opacity: 0, x: direction * -20}
                    }
                    transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                    className="absolute inset-0 flex items-center justify-center p-1.5"
                  >
                    {hasImageFailed ? (
                      <div
                        data-testid="screenshot-fallback"
                        className="w-full h-full rounded-xl bg-sky-50 border border-sky-100 flex flex-col items-center justify-center text-center p-5 gap-3"
                      >
                        <span className="w-12 h-12 rounded-2xl bg-white border border-sky-200 text-sky-600 flex items-center justify-center shadow-xs">
                          <Smartphone className="w-6 h-6" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-semibold text-sky-700">
                          {activeScreen.category}
                        </span>
                        <p className="font-display text-sm font-bold text-slate-900 leading-snug">
                          {activeScreen.title}
                        </p>
                      </div>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={activeScreen.src}
                        alt={`${activeScreen.title} — Next Play app screenshot ${activeIndex + 1} of ${total}`}
                        width={280}
                        height={598}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(activeScreen.src)}
                        className="w-full h-full object-contain rounded-xl"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Active Screen Details & Step Controls */}
            <div className="flex flex-col justify-between gap-6 min-w-0">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-sky-700">
                    {activeScreen.category}
                  </span>
                  <span
                    className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-sky-200 text-sky-800 text-xs font-semibold tabular-nums"
                    data-testid="screenshot-counter"
                  >
                    {copy.screenCounterPrefix} {activeIndex + 1} {copy.screenCounterOf} {total}
                  </span>
                </div>

                <h3
                  className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
                  data-testid="screenshot-title"
                >
                  {activeScreen.title}
                </h3>

                <p className="text-[15px] sm:text-[16px] text-slate-700 leading-relaxed">
                  {activeScreen.description}
                </p>
              </div>

              {/* Primary One-by-One Button Controls */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-white hover:bg-sky-100/70 text-sky-700 border border-sky-200 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.previousButton}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 active:bg-sky-700 text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                  >
                    <span>{copy.nextScreenshotButton}</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Compact Numbered Step Selector */}
                <div
                  role="group"
                  aria-label="Jump to app screenshot"
                  className="flex flex-wrap items-center gap-1.5 pt-1"
                >
                  {screenshots.map((screen, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={screen.id}
                        type="button"
                        onClick={() => handleSelectIndex(idx)}
                        aria-label={`View screen ${idx + 1}: ${screen.title}`}
                        aria-current={isCurrent ? 'step' : undefined}
                        className={`min-w-[34px] h-[34px] px-2 rounded-lg text-xs font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                          isCurrent
                            ? 'bg-sky-600 text-white shadow-sm'
                            : 'bg-white text-slate-600 border border-sky-100 hover:border-sky-300 hover:text-sky-700'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
