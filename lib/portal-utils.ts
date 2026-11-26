import {
  APP_SCREENSHOTS,
  DELETION_EMAIL_SUBJECT,
  DELETION_REQUEST_EMAIL,
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  LEGAL_DOCUMENTS,
  LegalDocument,
  LegalTabId,
} from './legal-content';
import {
  APP_SCREENSHOTS_BN,
  FAQ_CATEGORIES_BN,
  FAQ_ITEMS_BN,
  LEGAL_DOCUMENTS_BN,
  Language,
  PORTAL_COPY_BN,
  PORTAL_COPY_EN,
  PortalCopy,
} from './legal-content-bn';

const VALID_TABS: ReadonlySet<string> = new Set<LegalTabId>([
  'privacy',
  'terms',
  'deletion',
]);

export function isValidTabId(value: string): value is LegalTabId {
  return VALID_TABS.has(value);
}

export function resolveTabFromHash(hashOrQuery: string): LegalTabId {
  const normalized = hashOrQuery.trim().toLowerCase().replace(/^[#?]/, '');

  if (normalized.startsWith('tab=')) {
    const paramValue = normalized.slice(4).split('&')[0];
    if (isValidTabId(paramValue)) {
      return paramValue;
    }
  }

  if (isValidTabId(normalized)) {
    return normalized;
  }

  if (normalized.startsWith('terms')) return 'terms';
  if (normalized.startsWith('deletion') || normalized.startsWith('account-deletion')) {
    return 'deletion';
  }
  return 'privacy';
}

export function getTabHash(tabId: LegalTabId): string {
  const doc = getDocumentById(tabId);
  return doc.hash;
}

export function getDocumentById(
  tabId: LegalTabId,
  documents: readonly LegalDocument[] = LEGAL_DOCUMENTS,
): LegalDocument {
  return documents.find((doc) => doc.id === tabId) ?? documents[0];
}

export function getLocalizedPortalContent(lang: Language) {
  if (lang === 'bn') {
    return {
      copy: PORTAL_COPY_BN,
      documents: LEGAL_DOCUMENTS_BN,
      faqs: FAQ_ITEMS_BN,
      faqCategories: FAQ_CATEGORIES_BN,
      screenshots: APP_SCREENSHOTS_BN,
    };
  }
  return {
    copy: PORTAL_COPY_EN,
    documents: LEGAL_DOCUMENTS,
    faqs: FAQ_ITEMS,
    faqCategories: FAQ_CATEGORIES,
    screenshots: APP_SCREENSHOTS,
  };
}

export function buildMailtoUrl(email: string, subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) {
    params.set('subject', subject);
  }
  if (body) {
    params.set('body', body);
  }
  const query = params.toString().replace(/\+/g, '%20');
  return query ? `mailto:${email}?${query}` : `mailto:${email}`;
}

export function buildDeletionMailtoUrl(): string {
  return buildMailtoUrl(
    DELETION_REQUEST_EMAIL,
    DELETION_EMAIL_SUBJECT,
    'Hello Next Play Studio,\n\nPlease permanently delete my Next Play account and all associated data (profile, uploaded videos, comments, likes, and watch history).\n\nRegistered Email: [Enter your registered email]\nSign-In Method: [Email/Password | Google Sign-In | Facebook Login]\n',
  );
}

export async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback for restricted iframe contexts.
    }
  }

  if (typeof document === 'undefined') {
    return false;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  textarea.style.pointerEvents = 'none';
  document.body.appendChild(textarea);
  textarea.select();

  try {
    const succeeded = document.execCommand('copy');
    return succeeded;
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

export function filterFaqItems<T extends {category: string}>(
  items: readonly T[],
  category: 'all' | string,
): T[] {
  if (category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function getNextScreenshotIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}

export function getPrevScreenshotIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex - 1 + total) % total;
}

export function getPrintDocumentTitle(doc: Pick<LegalDocument, 'documentTitle' | 'effectiveDate'>): string {
  return `Next Play — ${doc.documentTitle} (${doc.effectiveDate})`;
}

export function triggerPrintDocument(
  doc: Pick<LegalDocument, 'documentTitle' | 'effectiveDate'>,
  win: {
    print?: () => void;
    addEventListener?: (type: string, listener: () => void, options?: {once?: boolean}) => void;
  } | undefined = typeof window !== 'undefined' ? window : undefined,
  docObj: {title: string} | undefined = typeof document !== 'undefined' ? document : undefined,
): boolean {
  if (!win || typeof win.print !== 'function') {
    return false;
  }

  const previousTitle = docObj?.title;
  if (docObj) {
    docObj.title = getPrintDocumentTitle(doc);
  }

  const restoreTitle = () => {
    if (docObj && previousTitle !== undefined) {
      docObj.title = previousTitle;
    }
  };

  if (typeof win.addEventListener === 'function') {
    win.addEventListener('afterprint', restoreTitle, {once: true});
  }

  try {
    win.print();
    return true;
  } finally {
    if (typeof win.addEventListener !== 'function') {
      restoreTitle();
    }
  }
}

export interface BreadcrumbItem {
  id: string;
  label: string;
  targetType: 'home' | 'portal' | 'document' | 'section';
  targetId?: string;
  isCurrent: boolean;
}

export function buildBreadcrumbTrail(
  doc: LegalDocument,
  copy: Pick<PortalCopy, 'breadcrumbHome' | 'heroTitle'>,
  activeSectionId?: string | null,
): BreadcrumbItem[] {
  const activeSection = activeSectionId
    ? doc.sections.find((section) => section.id === activeSectionId)
    : undefined;

  const items: BreadcrumbItem[] = [
    {
      id: 'home',
      label: copy.breadcrumbHome,
      targetType: 'home',
      isCurrent: false,
    },
    {
      id: 'portal',
      label: copy.heroTitle,
      targetType: 'portal',
      isCurrent: false,
    },
    {
      id: `doc-${doc.id}`,
      label: doc.tabLabel,
      targetType: 'document',
      targetId: doc.id,
      isCurrent: !activeSection,
    },
  ];

  if (activeSection) {
    items.push({
      id: `section-${activeSection.id}`,
      label: activeSection.shortTitle,
      targetType: 'section',
      targetId: activeSection.id,
      isCurrent: true,
    });
  }

  return items;
}

