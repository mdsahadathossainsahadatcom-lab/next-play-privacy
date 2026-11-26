import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  APP_SCREENSHOTS,
  DELETION_EMAIL_SUBJECT,
  DELETION_REQUEST_EMAIL,
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  LEGAL_DOCUMENTS,
  SUPPORT_EMAIL,
} from './legal-content';
import {
  buildBreadcrumbTrail,
  buildDeletionMailtoUrl,
  buildMailtoUrl,
  filterFaqItems,
  getDocumentById,
  getLocalizedPortalContent,
  getNextScreenshotIndex,
  getPrevScreenshotIndex,
  getPrintDocumentTitle,
  getTabHash,
  resolveTabFromHash,
  triggerPrintDocument,
} from './portal-utils';

test('resolveTabFromHash resolves valid hashes and query strings with privacy default', () => {
  assert.equal(resolveTabFromHash(''), 'privacy');
  assert.equal(resolveTabFromHash('#privacy'), 'privacy');
  assert.equal(resolveTabFromHash('#terms'), 'terms');
  assert.equal(resolveTabFromHash('#deletion'), 'deletion');
  assert.equal(resolveTabFromHash('#account-deletion'), 'deletion');
  assert.equal(resolveTabFromHash('?tab=terms'), 'terms');
  assert.equal(resolveTabFromHash('?tab=deletion'), 'deletion');
  assert.equal(resolveTabFromHash('#unknown-section'), 'privacy');
});

test('getTabHash and getDocumentById stay consistent across all 3 tabs', () => {
  assert.equal(LEGAL_DOCUMENTS.length, 3);
  for (const doc of LEGAL_DOCUMENTS) {
    assert.equal(getDocumentById(doc.id).id, doc.id);
    assert.equal(getTabHash(doc.id), doc.hash);
    assert.ok(doc.sections.length >= 3, `${doc.id} should have at least 3 sections`);
    const ids = new Set(doc.sections.map((s) => s.id));
    assert.equal(ids.size, doc.sections.length, `${doc.id} section IDs must be unique`);
  }
});

test('Privacy Policy contains all 7 mandatory sections and compliance disclosures', () => {
  const privacy = getDocumentById('privacy');
  assert.equal(privacy.sections.length, 7);

  const combinedText = privacy.sections
    .flatMap((section) => [
      section.title,
      ...section.paragraphs,
      ...(section.listItems?.map((i) => `${i.label ?? ''} ${i.text}`) ?? []),
      section.callout ? `${section.callout.title} ${section.callout.body}` : '',
    ])
    .join('\n');

  const requiredPhrases = [
    'Next Play Studio',
    'Google Firebase Authentication',
    'Email/Password',
    'Google Sign-In',
    'Facebook Login',
    'Cloud Firestore',
    'CSAE/CSAM',
    'Report Video',
    'Block User',
    'Google AdMob',
    'Advertising ID',
    'We never sell, rent, or trade your personal data to third parties or data brokers.',
    'TLS/SSL (HTTPS)',
    '13 years and older',
    SUPPORT_EMAIL,
  ];

  for (const phrase of requiredPhrases) {
    assert.ok(
      combinedText.includes(phrase),
      `Privacy Policy is missing required phrase: "${phrase}"`,
    );
  }
});

test('Account Deletion Policy includes both In-App and 7-business-day Email methods', () => {
  const deletion = getDocumentById('deletion');
  const methodSection = deletion.sections.find((s) => s.deletionMethods?.length);
  assert.ok(methodSection, 'Account Deletion must include structured deletionMethods');
  assert.equal(methodSection.deletionMethods?.length, 2);

  const inAppSteps = methodSection.deletionMethods![0].steps.join(' ');
  assert.ok(inAppSteps.includes('Profile / Settings'));
  assert.ok(inAppSteps.includes('Account Settings'));
  assert.ok(inAppSteps.includes('Delete Account'));

  const emailMethod = methodSection.deletionMethods![1];
  assert.equal(emailMethod.emailAddress, DELETION_REQUEST_EMAIL);
  assert.equal(emailMethod.emailSubject, DELETION_EMAIL_SUBJECT);
  assert.ok(emailMethod.steps.join(' ').includes('7 business days'));
});

test('buildMailtoUrl and buildDeletionMailtoUrl encode parameters cleanly', () => {
  assert.equal(SUPPORT_EMAIL, 'mdsahadathossainsahadatcom@gmail.com');
  const simple = buildMailtoUrl(SUPPORT_EMAIL, 'Privacy Inquiry');
  assert.equal(simple, 'mailto:mdsahadathossainsahadatcom@gmail.com?subject=Privacy%20Inquiry');

  const deletionUrl = buildDeletionMailtoUrl();
  assert.ok(deletionUrl.startsWith(`mailto:${DELETION_REQUEST_EMAIL}?`));
  assert.ok(deletionUrl.includes('subject=Account%20Deletion%20Request'));
});

test('all legal documents and FAQs use only the official support email', () => {
  const allText = JSON.stringify({LEGAL_DOCUMENTS, FAQ_ITEMS});
  assert.equal(allText.includes('support@nextplaystudio.com'), false);
  assert.ok(allText.includes('mdsahadathossainsahadatcom@gmail.com'));
});

test('FAQ items have unique IDs, valid categories, and filterFaqItems returns accurate subsets', () => {
  assert.ok(FAQ_ITEMS.length >= 6);
  assert.equal(FAQ_CATEGORIES[0].id, 'all');

  const ids = new Set(FAQ_ITEMS.map((item) => item.id));
  assert.equal(ids.size, FAQ_ITEMS.length);

  assert.equal(filterFaqItems(FAQ_ITEMS, 'all').length, FAQ_ITEMS.length);
  const privacyItems = filterFaqItems(FAQ_ITEMS, 'privacy');
  const contentItems = filterFaqItems(FAQ_ITEMS, 'content');
  const accountItems = filterFaqItems(FAQ_ITEMS, 'account');

  assert.ok(privacyItems.length >= 2);
  assert.ok(contentItems.length >= 2);
  assert.ok(accountItems.length >= 2);
  assert.equal(
    privacyItems.length + contentItems.length + accountItems.length,
    FAQ_ITEMS.length,
  );
  assert.ok(privacyItems.every((item) => item.category === 'privacy'));
  assert.ok(contentItems.every((item) => item.category === 'content'));
  assert.ok(accountItems.every((item) => item.category === 'account'));
});

test('APP_SCREENSHOTS contains 13 unique valid app screenshots and circular navigation wraps cleanly', () => {
  assert.equal(APP_SCREENSHOTS.length, 13);
  const ids = new Set(APP_SCREENSHOTS.map((s) => s.id));
  const srcs = new Set(APP_SCREENSHOTS.map((s) => s.src));
  assert.equal(ids.size, 13);
  assert.equal(srcs.size, 13);

  const bnScreenshots = getLocalizedPortalContent('bn').screenshots;
  assert.equal(bnScreenshots.length, 13);

  APP_SCREENSHOTS.forEach((screen, index) => {
    const expectedSrc = `./screenshots/screen-${index + 1}.jpg`;
    assert.equal(screen.src, expectedSrc);
    assert.equal(bnScreenshots[index].src, expectedSrc);
    assert.equal(screen.src.startsWith('blob:'), false);
    assert.ok(screen.title.length > 0);
    assert.ok(screen.description.length > 0);

    const diskPath = path.join(process.cwd(), 'public', screen.src.slice(2));
    assert.ok(fs.existsSync(diskPath), `Missing static screenshot file: ${diskPath}`);
  });

  const nojekyllPath = path.join(process.cwd(), 'public', '.nojekyll');
  assert.ok(fs.existsSync(nojekyllPath), 'public/.nojekyll must exist for GitHub Pages');

  assert.equal(getNextScreenshotIndex(0, 13), 1);
  assert.equal(getNextScreenshotIndex(12, 13), 0);
  assert.equal(getPrevScreenshotIndex(0, 13), 12);
  assert.equal(getPrevScreenshotIndex(5, 13), 4);
});

test('getLocalizedPortalContent provides complete English and Bengali bundles in sync', () => {
  const en = getLocalizedPortalContent('en');
  const bn = getLocalizedPortalContent('bn');

  assert.equal(bn.documents.length, en.documents.length);
  assert.equal(bn.faqs.length, en.faqs.length);
  assert.equal(bn.faqCategories.length, en.faqCategories.length);
  assert.equal(bn.screenshots.length, en.screenshots.length);

  for (let i = 0; i < en.documents.length; i += 1) {
    assert.equal(bn.documents[i].id, en.documents[i].id);
    assert.equal(bn.documents[i].sections.length, en.documents[i].sections.length);
  }

  assert.equal(getDocumentById('deletion', bn.documents).id, 'deletion');
  const bnText = JSON.stringify(bn);
  assert.equal(bnText.includes('support@nextplaystudio.com'), false);
  assert.ok(bnText.includes('mdsahadathossainsahadatcom@gmail.com'));
});

test('getPrintDocumentTitle and triggerPrintDocument format title and invoke window.print cleanly', () => {
  const privacyEn = getDocumentById('privacy');
  assert.equal(
    getPrintDocumentTitle(privacyEn),
    'Next Play — Privacy Policy (November 2026)',
  );

  const deletionBn = getDocumentById('deletion', getLocalizedPortalContent('bn').documents);
  assert.equal(
    getPrintDocumentTitle(deletionBn),
    'Next Play — অ্যাকাউন্ট ও ডেটা ডিলিশন নীতি (নভেম্বর ২০২৬)',
  );

  let printedCount = 0;
  let afterPrintCb: (() => void) | undefined;
  const fakeDoc = {title: 'Next Play — Legal & Privacy Center'};
  const fakeWin = {
    print: () => {
      printedCount += 1;
      assert.equal(fakeDoc.title, 'Next Play — Privacy Policy (November 2026)');
    },
    addEventListener: (_type: string, listener: () => void) => {
      afterPrintCb = listener;
    },
  };

  assert.equal(triggerPrintDocument(privacyEn, privacyEn ? fakeWin : undefined, fakeDoc), true);
  assert.equal(printedCount, 1);
  afterPrintCb?.();
  assert.equal(fakeDoc.title, 'Next Play — Legal & Privacy Center');
  assert.equal(triggerPrintDocument(privacyEn, undefined, fakeDoc), false);
});

test('all English and Bengali legal documents include valid Last Updated timestamps', () => {
  const isoPattern = /^\d{4}-\d{2}-\d{2}$/;
  const enDocs = getLocalizedPortalContent('en').documents;
  const bnDocs = getLocalizedPortalContent('bn').documents;

  for (const doc of [...enDocs, ...bnDocs]) {
    assert.ok(doc.lastUpdated.trim().length > 0, `${doc.id} must have lastUpdated`);
    assert.match(doc.lastUpdatedIso, isoPattern, `${doc.id} must have YYYY-MM-DD lastUpdatedIso`);
  }
});

test('buildBreadcrumbTrail tracks current document and active section in English and Bengali', () => {
  const en = getLocalizedPortalContent('en');
  const termsDoc = getDocumentById('terms', en.documents);

  const baseTrail = buildBreadcrumbTrail(termsDoc, en.copy);
  assert.equal(baseTrail.length, 3);
  assert.deepEqual(
    baseTrail.map((item) => item.label),
    ['Next Play', 'Legal & Privacy Center', 'Terms of Service'],
  );
  assert.equal(baseTrail[2].isCurrent, true);

  const sectionTrail = buildBreadcrumbTrail(termsDoc, en.copy, 'terms-copyright');
  assert.equal(sectionTrail.length, 4);
  assert.equal(sectionTrail[2].isCurrent, false);
  assert.equal(sectionTrail[3].label, '4. Copyright Policy');
  assert.equal(sectionTrail[3].isCurrent, true);

  const bn = getLocalizedPortalContent('bn');
  const deletionBn = getDocumentById('deletion', bn.documents);
  const bnTrail = buildBreadcrumbTrail(deletionBn, bn.copy, 'deletion-methods');
  assert.deepEqual(
    bnTrail.map((item) => item.label),
    ['Next Play', 'আইনগত ও গোপনীয়তা কেন্দ্র', 'অ্যাকাউন্ট ডিলিট', '২. ডিলিট করার উপায়'],
  );
});



