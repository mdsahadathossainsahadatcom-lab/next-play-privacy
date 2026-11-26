import {
  AppScreenshot,
  DELETION_EMAIL_SUBJECT,
  DELETION_REQUEST_EMAIL,
  FaqFilterCategory,
  FaqItem,
  LAST_UPDATED_DATE_ISO,
  LegalDocument,
  LegalTabId,
} from './legal-content';

export type Language = 'en' | 'bn';

export interface PortalCopy {
  headerSubtitle: string;
  effectiveBadge: string;
  printButton: string;
  printAriaLabel: string;
  breadcrumbAria: string;
  breadcrumbHome: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitlePrefix: string;
  heroAppName: string;
  heroSubtitleSuffix: string;
  tabListAria: string;
  effectiveWord: string;
  lastUpdatedLabel: string;
  tocLabel: string;
  composeDeletionEmail: string;
  copyDeletionEmail: string;
  emailCopied: string;
  appPreviewEyebrow: string;
  appPreviewTitle: string;
  appPreviewSubtitle: string;
  hideScreenshots: string;
  viewScreenshots: string;
  screenCounterPrefix: string;
  screenCounterOf: string;
  previousButton: string;
  nextScreenshotButton: string;
  faqEyebrow: string;
  faqTitle: string;
  faqSubtitle: string;
  relatedTabLabels: Record<LegalTabId, string>;
  contactEyebrow: string;
  contactTitle: string;
  contactDescription: string;
  copyEmailButton: string;
  copiedButton: string;
  emailSupportButton: string;
  emailInquirySubject: string;
  footerCopyright: string;
}

export const PORTAL_COPY_EN: PortalCopy = {
  headerSubtitle: 'by Next Play Studio',
  effectiveBadge: 'Effective: Nov 2026',
  printButton: 'Print / PDF',
  printAriaLabel: 'Download as PDF or print the current legal document',
  breadcrumbAria: 'Breadcrumb navigation',
  breadcrumbHome: 'Next Play',
  heroEyebrow: 'Official Compliance & Safety Documentation',
  heroTitle: 'Legal & Privacy Center',
  heroSubtitlePrefix:
    'Transparent privacy standards, terms of use, and account deletion instructions for the',
  heroAppName: 'Next Play',
  heroSubtitleSuffix: 'Android video streaming and sharing app by Next Play Studio.',
  tabListAria: 'Legal documentation sections',
  effectiveWord: 'Effective',
  lastUpdatedLabel: 'Last Updated',
  tocLabel: 'Quick Section Navigation',
  composeDeletionEmail: 'Compose Deletion Email',
  copyDeletionEmail: 'Copy Deletion Email',
  emailCopied: 'Email Copied!',
  appPreviewEyebrow: 'Next Play Android App Preview',
  appPreviewTitle: 'Inside the Next Play App',
  appPreviewSubtitle:
    'Browse all 13 screens one by one without cluttering the page. Use the buttons below to step through each feature screen.',
  hideScreenshots: 'Hide Screenshots',
  viewScreenshots: 'View Screenshots',
  screenCounterPrefix: 'Screen',
  screenCounterOf: 'of',
  previousButton: 'Previous',
  nextScreenshotButton: 'Next Screenshot',
  faqEyebrow: 'Common Questions',
  faqTitle: 'Frequently Asked Questions',
  faqSubtitle:
    'Quick answers about how Next Play protects user privacy, enforces community safety, and handles content and account deletion.',
  relatedTabLabels: {
    privacy: 'Read Privacy Policy',
    terms: 'Read Terms of Service',
    deletion: 'View Account Deletion Steps',
  },
  contactEyebrow: 'Privacy & Compliance Support',
  contactTitle: 'Contact Us',
  contactDescription:
    'For privacy inquiries, copyright notices, or official account support from Next Play Studio, contact our team directly at',
  copyEmailButton: 'Copy Email',
  copiedButton: 'Copied!',
  emailSupportButton: 'Email Support',
  emailInquirySubject: 'Next Play Privacy & Legal Inquiry',
  footerCopyright: '© 2026 Next Play Studio. All rights reserved.',
};

export const PORTAL_COPY_BN: PortalCopy = {
  headerSubtitle: 'নেক্সট প্লে স্টুডিও কর্তৃক',
  effectiveBadge: 'কার্যকর: নভে ২০২৬',
  printButton: 'প্রিন্ট / PDF',
  printAriaLabel: 'বর্তমান আইনগত নথিটি PDF হিসেবে সংরক্ষণ বা প্রিন্ট করুন',
  breadcrumbAria: 'ব্রেডক্রাম্ব নেভিগেশন',
  breadcrumbHome: 'Next Play',
  heroEyebrow: 'অফিশিয়াল কমপ্লায়েন্স ও নিরাপত্তা নীতিমালা',
  heroTitle: 'আইনগত ও গোপনীয়তা কেন্দ্র',
  heroSubtitlePrefix:
    'অ্যান্ড্রয়েড ভিডিও স্ট্রিমিং ও শেয়ারিং অ্যাপের স্বচ্ছ গোপনীয়তা নীতি, ব্যবহারের শর্তাবলী এবং অ্যাকাউন্ট মুছে ফেলার নির্দেশনা —',
  heroAppName: 'Next Play',
  heroSubtitleSuffix: '(Next Play Studio)।',
  tabListAria: 'আইনগত ডকুমেন্টেশন বিভাগ',
  effectiveWord: 'কার্যকর',
  lastUpdatedLabel: 'সর্বশেষ হালনাগাদ',
  tocLabel: 'দ্রুত বিভাগ নেভিগেশন',
  composeDeletionEmail: 'ডিলিট ইমেল লিখুন',
  copyDeletionEmail: 'ডিলিট ইমেল কপি করুন',
  emailCopied: 'ইমেল কপি হয়েছে!',
  appPreviewEyebrow: 'Next Play অ্যান্ড্রয়েড অ্যাপ প্রিভিউ',
  appPreviewTitle: 'Next Play অ্যাপের ভেতরের দৃশ্য',
  appPreviewSubtitle:
    'পেজ জুড়ে একসাথে সব ছবি না রেখে একটার পর একটা ১৩টি অ্যাপ স্ক্রিন দেখুন। নিচের বোতাম চেপে প্রতিটি ফিচার ঘুরে দেখুন।',
  hideScreenshots: 'স্ক্রিনশট লুকান',
  viewScreenshots: 'স্ক্রিনশট দেখুন',
  screenCounterPrefix: 'স্ক্রিন',
  screenCounterOf: 'এর মধ্যে',
  previousButton: 'আগেরটি',
  nextScreenshotButton: 'পরবর্তী স্ক্রিনশট',
  faqEyebrow: 'সাধারণ জিজ্ঞাসা',
  faqTitle: 'সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)',
  faqSubtitle:
    'Next Play কীভাবে ব্যবহারকারীর গোপনীয়তা রক্ষা করে, কনটেন্ট নিরাপত্তা বজায় রাখে এবং অ্যাকাউন্ট ডিলিট করে সে বিষয়ে দ্রুত উত্তর।',
  relatedTabLabels: {
    privacy: 'প্রাইভেসি পলিসি পড়ুন',
    terms: 'টার্মস অব সার্ভিস পড়ুন',
    deletion: 'অ্যাকাউন্ট ডিলিশন ধাপ দেখুন',
  },
  contactEyebrow: 'গোপনীয়তা ও কমপ্লায়েন্স সহায়তা',
  contactTitle: 'যোগাযোগ করুন',
  contactDescription:
    'গোপনীয়তা সংক্রান্ত জিজ্ঞাসা, কপিরাইট নোটিশ বা Next Play Studio-এর অফিশিয়াল অ্যাকাউন্ট সহায়তার জন্য সরাসরি ইমেল করুন:',
  copyEmailButton: 'ইমেল কপি করুন',
  copiedButton: 'কপি হয়েছে!',
  emailSupportButton: 'ইমেল পাঠান',
  emailInquirySubject: 'Next Play Privacy & Legal Inquiry',
  footerCopyright: '© ২০২৬ Next Play Studio. সর্বস্বত্ব সংরক্ষিত।',
};

export const LEGAL_DOCUMENTS_BN: LegalDocument[] = [
  {
    id: 'privacy',
    tabLabel: 'প্রাইভেসি পলিসি',
    hash: '#privacy',
    documentTitle: 'প্রাইভেসি পলিসি (গোপনীয়তা নীতি)',
    subtitle:
      'Next Play অ্যান্ড্রয়েড অ্যাপ্লিকেশনের জন্য Next Play Studio কীভাবে অ্যাকাউন্ট, মিডিয়া এবং বিজ্ঞাপন সংক্রান্ত তথ্য সংগ্রহ ও সুরক্ষিত রাখে।',
    effectiveDate: 'নভেম্বর ২০২৬',
    lastUpdated: '২৬ নভেম্বর, ২০২৬',
    lastUpdatedIso: LAST_UPDATED_DATE_ISO,
    sections: [
      {
        id: 'privacy-introduction',
        number: '01',
        title: '১. ভূমিকা ও পরিধি',
        shortTitle: '১. ভূমিকা ও পরিধি',
        paragraphs: [
          'এই গোপনীয়তা নীতি Next Play Studio ("আমরা" বা "আমাদের") কর্তৃক নির্মিত ও প্রকাশিত Next Play অ্যান্ড্রয়েড ভিডিও স্ট্রিমিং ও শেয়ারিং অ্যাপ্লিকেশনের জন্য প্রযোজ্য। Next Play ইনস্টল, নিবন্ধন বা ব্যবহার করার মাধ্যমে আপনি এই নীতিতে বর্ণিত তথ্য সংগ্রহ ও প্রক্রিয়াকরণে সম্মতি প্রদান করছেন।',
          'ব্যবহারকারী, কনটেন্ট ক্রিয়েটর, অভিভাবক এবং Google Play Store ও Google AdMob পর্যালোচকদের জন্য প্ল্যাটফর্মের প্রতিটি ডেটা প্রক্রিয়া স্পষ্টভাবে তুলে ধরতেই এই নথি তৈরি করা হয়েছে।',
        ],
      },
      {
        id: 'privacy-collection',
        number: '02',
        title: '২. সংগৃহীত তথ্য ও অথেনটিকেশন',
        shortTitle: '২. তথ্য ও লগইন',
        paragraphs: [
          'অ্যাকাউন্ট তৈরি, নিরাপদ লগইন, প্রোফাইল প্রদর্শন এবং পছন্দসমূহ সিঙ্ক করার জন্য আমরা শুধুমাত্র প্রয়োজনীয় তথ্য সংগ্রহ করি — যেমন আপনার নাম, ইমেল ঠিকানা, প্রোফাইল ছবি এবং একটি ইউনিক ইউজার আইডি।',
          'ব্যবহারকারীর সাইন-ইন Google Firebase Authentication দ্বারা পরিচালিত হয় এবং নিচের লগইন মাধ্যমগুলো সমর্থন করে:',
        ],
        listTitle: 'অথেনটিকেশন ও কার্যকরী অ্যাপ ডেটা',
        listItems: [
          {
            label: 'Google Firebase Authentication',
            text: 'নিরাপদ প্রবেশাধিকারের জন্য Email/Password রেজিস্ট্রেশন, Google Sign-In এবং Facebook Login সমর্থন করে।',
          },
          {
            label: 'Cloud Firestore অ্যাপ ডেটা',
            text: 'আপনার ওয়াচ হিস্ট্রি, লাইক করা ভিডিও, মন্তব্য, চ্যানেল সাবস্ক্রিপশন এবং আপলোড করা ভিডিও ও থাম্বনেইল সংরক্ষণ করে।',
          },
          {
            label: 'অ্যাকাউন্ট সিঙ্ক ও পছন্দসমূহ',
            text: 'প্লেব্যাক সেটিংস, ব্লক করা ব্যবহারকারীর তালিকা এবং ক্রিয়েটর চ্যানেল প্রোফাইল সংরক্ষণ করে।',
          },
        ],
      },
      {
        id: 'privacy-child-safety',
        number: '03',
        title: '৩. জিরো-টলারেন্স কনটেন্ট ও শিশু নিরাপত্তা নীতি',
        shortTitle: '৩. শিশু নিরাপত্তা নীতি',
        paragraphs: [
          'Next Play ক্ষতিকর, অশ্লীল বা অবৈধ কনটেন্টের বিরুদ্ধে কঠোর জিরো-টলারেন্স নীতি অনুসরণ করে। পর্নোগ্রাফি বা নগ্নতা, সন্ত্রাসবাদ ও চরমপন্থা, বিদ্বেষমূলক বক্তব্য, হয়রানি, সহিংসতা এবং যেকোনো ধরনের Child Sexual Abuse and Exploitation (CSAE/CSAM) সম্পূর্ণরূপে নিষিদ্ধ।',
          'অ্যাপের ভেতরেই তাৎক্ষণিক Report Video এবং Block User সুবিধা রয়েছে। কমিউনিটির সদস্যরা নীতিমালা ভঙ্গকারী ভিডিও বা অ্যাকাউন্ট রিপোর্ট করলে তা দ্রুত পর্যালোচনা করে স্থায়ীভাবে অপসারণ করা হয় এবং প্রয়োজনে আইনশৃঙ্খলা বাহিনীকে অবহিত করা হয়।',
        ],
        callout: {
          tone: 'alert',
          title: 'কঠোর জিরো-টলারেন্স নিরাপত্তা অঙ্গীকার',
          body: 'CSAE/CSAM, অশ্লীল কনটেন্ট, সন্ত্রাসবাদ, বিদ্বেষমূলক বক্তব্য বা তীব্র হয়রানির সাথে জড়িত যেকোনো কনটেন্ট তাৎক্ষণিকভাবে স্থায়ী অপসারণ এবং অ্যাকাউন্ট বাতিলের কারণ হবে।',
        },
      },
      {
        id: 'privacy-advertising',
        number: '04',
        title: '৪. বিজ্ঞাপন ও তৃতীয়-পক্ষ সেবা (Google AdMob ও Firebase)',
        shortTitle: '৪. AdMob ও Firebase',
        paragraphs: [
          'Next Play-এর ব্যাকএন্ড অবকাঠামো Google Firebase (Authentication, Cloud Firestore ও এনক্রিপ্টেড ক্লাউড স্টোরেজ)-এ পরিচালিত হয় এবং অ্যাপ-মধ্যস্থ বিজ্ঞাপন Google AdMob-এর মাধ্যমে প্রদর্শিত হয়।',
          'Google Play নীতিমালা মেনে বিজ্ঞাপন পরিবেশন ও পরিমাপের জন্য Google AdMob ডিভাইসের Advertising ID, সাধারণ নেটওয়ার্ক তথ্য ও ডায়াগনস্টিক ডেটা ব্যবহার করতে পারে। আপনি চাইলে আপনার অ্যান্ড্রয়েড ডিভাইসের প্রাইভেসি সেটিংস থেকে অ্যাড পার্সোনালাইজেশন সীমিত বা রিসেট করতে পারেন।',
        ],
        callout: {
          tone: 'sky',
          title: 'তৃতীয় পক্ষের কাছে ডেটা বিক্রি না করার অঙ্গীকার',
          body: 'আমরা কখনোই কোনো তৃতীয় পক্ষ বা ডেটা ব্রোকারের কাছে আপনার ব্যক্তিগত তথ্য বিক্রি, ভাড়া বা বিনিময় করি না।',
        },
      },
      {
        id: 'privacy-security',
        number: '05',
        title: '৫. ডেটা এনক্রিপশন, নিরাপত্তা ও গোপনীয়তা সুরক্ষা',
        shortTitle: '৫. নিরাপত্তা ও এনক্রিপশন',
        paragraphs: [
          'ব্যবহারকারীর অ্যাকাউন্ট তথ্য ও আপলোড করা ভিডিও সুরক্ষিত রাখা আমাদের সর্বোচ্চ অগ্রাধিকার। সকল অ্যাকাউন্ট ডেটা, অথেনটিকেশন টোকেন এবং ভিডিও আপলোড পরিবহনকালে TLS/SSL (HTTPS) এবং সংরক্ষণকালে Google Firebase সার্ভারে এনক্রিপ্টেড থাকে।',
          'ব্যক্তিগত অ্যাকাউন্ট তথ্য কঠোর সার্ভার-সাইড অ্যাক্সেস কন্ট্রোল দ্বারা সুরক্ষিত; নিরাপত্তা রিপোর্ট, অপব্যবহারের অভিযোগ বা আইনি বাধ্যবাধকতা তদন্ত ছাড়া অ্যাডমিনিস্ট্রেটররা কখনোই ব্যক্তিগত তথ্য পরিদর্শন করেন না।',
        ],
      },
      {
        id: 'privacy-age',
        number: '06',
        title: '৬. বয়সসীমা (১৩+)',
        shortTitle: '৬. বয়সসীমা (১৩+)',
        paragraphs: [
          'Next Play শুধুমাত্র ১৩ বছর এবং তদূর্ধ্ব বয়সী ব্যবহারকারীদের জন্য নির্ধারিত। আমরা জেনেশুনে ১৩ বছরের কম বয়সী শিশুদের কাছ থেকে কোনো ব্যক্তিগত তথ্য সংগ্রহ বা সংরক্ষণ করি না।',
          'আপনি যদি একজন অভিভাবক হয়ে থাকেন এবং মনে করেন আপনার ১৩ বছরের কম বয়সী সন্তান Next Play-তে অ্যাকাউন্ট তৈরি করেছে, তবে অনুগ্রহ করে অবিলম্বে mdsahadathossainsahadatcom@gmail.com ঠিকানায় যোগাযোগ করুন যাতে আমরা অ্যাকাউন্ট ও সকল তথ্য স্থায়ীভাবে মুছে ফেলতে পারি।',
        ],
      },
      {
        id: 'privacy-rights',
        number: '07',
        title: '৭. ব্যবহারকারীর অধিকার ও যোগাযোগ',
        shortTitle: '৭. অধিকার ও যোগাযোগ',
        paragraphs: [
          'Next Play-তে আপনার ব্যক্তিগত তথ্যের ওপর আপনার পূর্ণ নিয়ন্ত্রণ রয়েছে। আপনি আপনার প্রোফাইল তথ্য দেখতে, প্রোফাইল সেটিংস থেকে তা সংশোধন করতে এবং আপনার অ্যাকাউন্টসহ আপলোড করা ভিডিও, মন্তব্য, লাইক ও ওয়াচ হিস্ট্রি স্থায়ীভাবে মুছে ফেলার অনুরোধ করতে পারেন।',
          'এই গোপনীয়তা নীতি বা ডেটা সুরক্ষা সংক্রান্ত যেকোনো প্রশ্নের জন্য Next Play Studio-এর সাথে mdsahadathossainsahadatcom@gmail.com ঠিকানায় যোগাযোগ করুন।',
        ],
      },
    ],
  },
  {
    id: 'terms',
    tabLabel: 'টার্মস অব সার্ভিস',
    hash: '#terms',
    documentTitle: 'টার্মস অব সার্ভিস (ব্যবহারের শর্তাবলী)',
    subtitle:
      'Next Play-তে অ্যাকাউন্টের দায়িত্ব, কনটেন্ট মালিকানা, কপিরাইট নীতি এবং গ্রহণযোগ্য ব্যবহারের নিয়মাবলী।',
    effectiveDate: 'নভেম্বর ২০২৬',
    lastUpdated: '২৬ নভেম্বর, ২০২৬',
    lastUpdatedIso: LAST_UPDATED_DATE_ISO,
    sections: [
      {
        id: 'terms-acceptance',
        number: '01',
        title: '১. শর্তাবলী গ্রহণ ও যোগ্যতা',
        shortTitle: '১. গ্রহণ ও বয়স',
        paragraphs: [
          'Next Play অ্যান্ড্রয়েড অ্যাপ ডাউনলোড, প্রবেশ বা ব্যবহার করার মাধ্যমে আপনি এই ব্যবহারের শর্তাবলী এবং আমাদের প্রাইভেসি পলিসি মেনে চলতে সম্মত হচ্ছেন। আপনি শর্তগুলোতে সম্মত না হলে অনুগ্রহ করে অ্যাপটি ব্যবহার করা থেকে বিরত থাকুন।',
          'অ্যাকাউন্ট খুলতে হলে আপনার বয়স কমপক্ষে ১৩ বছর হতে হবে। আপনার দেশে প্রাপ্তবয়স্ক হওয়ার বয়স পূর্ণ না হলে অভিভাবকের সম্মতি নিয়ে অ্যাপটি ব্যবহার করতে হবে।',
        ],
      },
      {
        id: 'terms-accounts',
        number: '02',
        title: '২. ব্যবহারকারীর অ্যাকাউন্টের দায়িত্ব',
        shortTitle: '২. অ্যাকাউন্ট দায়িত্ব',
        paragraphs: [
          'Email/Password, Google Sign-In বা Facebook Login — যে মাধ্যমেই লগইন করুন না কেন, আপনার লগইন তথ্যের গোপনীয়তা রক্ষা এবং অ্যাকাউন্টের অধীনে সংঘটিত সকল কার্যক্রমের দায়িত্ব আপনার।',
          'আপনি সঠিক তথ্য প্রদান করতে, অন্য কারো ছদ্মবেশ ধারণ না করতে এবং অননুমোদিত প্রবেশের সন্দেহ হলে দ্রুত mdsahadathossainsahadatcom@gmail.com ঠিকানায় Next Play Studio-কে জানাতে সম্মত হচ্ছেন।',
        ],
      },
      {
        id: 'terms-ownership',
        number: '03',
        title: '৩. কনটেন্টের মালিকানা ও স্ট্রিমিং লাইসেন্স',
        shortTitle: '৩. কনটেন্ট মালিকানা',
        paragraphs: [
          'Next Play-তে আপনার তৈরি ও আপলোড করা মৌলিক ভিডিও, থাম্বনেইল ও মন্তব্যের সম্পূর্ণ মালিকানা ও মেধাস্বত্ব আপনারই থাকবে। Next Play Studio আপনার মৌলিক সৃষ্টিকর্মের মালিকানা দাবি করে না।',
          'কনটেন্ট আপলোড করার মাধ্যমে আপনি শুধুমাত্র প্ল্যাটফর্ম পরিচালনা, স্ট্রিমিং ও প্রদর্শনের উদ্দেশ্যে Next Play Studio-কে একটি অ-একচেটিয়া, রয়্যালটি-মুক্ত ও প্রত্যাহারযোগ্য লাইসেন্স প্রদান করেন। আপনি ভিডিও বা অ্যাকাউন্ট ডিলিট করলে এই লাইসেন্স শেষ হয়ে যায়।',
        ],
      },
      {
        id: 'terms-copyright',
        number: '04',
        title: '৪. কপিরাইট লঙ্ঘনে কঠোর নিষেধাজ্ঞা',
        shortTitle: '৪. কপিরাইট নীতি',
        paragraphs: [
          'আপনি শুধুমাত্র নিজের তৈরি করা অথবা বৈধ অনুমতিপ্রাপ্ত ভিডিও, অডিও এবং থাম্বনেইল আপলোড করতে পারবেন। অনুমোদন ছাড়া কোনো পূর্ণদৈর্ঘ্য বা খণ্ডিত চলচ্চিত্র, টিভি অনুষ্ঠান, বাণিজ্যিক গান বা তৃতীয় পক্ষের কপিরাইটযুক্ত ক্লিপ আপলোড করা কঠোরভাবে নিষিদ্ধ।',
          'বৈধ কপিরাইট অভিযোগ পাওয়া মাত্রই Next Play Studio দ্রুত ব্যবস্থা নেয় এবং বারবার নিয়ম ভঙ্গকারীদের অ্যাকাউন্ট স্থায়ীভাবে বাতিল করে। স্বত্বাধিকারীরা প্রমাণের বিবরণসহ mdsahadathossainsahadatcom@gmail.com ঠিকানায় অনুরোধ পাঠাতে পারেন।',
        ],
      },
      {
        id: 'terms-community',
        number: '05',
        title: '৫. কমিউনিটি গাইডলাইন ও নিষিদ্ধ আচরণ',
        shortTitle: '৫. কমিউনিটি গাইডলাইন',
        paragraphs: [
          'Next Play-কে সবার জন্য নিরাপদ রাখতে নিচের যেকোনো ধরনের কনটেন্ট আপলোড, শেয়ার বা প্রচার করা সম্পূর্ণ নিষিদ্ধ:',
        ],
        listItems: [
          {
            label: 'অবৈধ ও ক্ষতিকর কনটেন্ট',
            text: 'পর্নোগ্রাফি, যৌনতাপূর্ণ কনটেন্ট, নগ্নতা বা যেকোনো ধরনের Child Sexual Abuse and Exploitation (CSAE/CSAM)।',
          },
          {
            label: 'সহিংসতা ও চরমপন্থা',
            text: 'সন্ত্রাসবাদ, সহিংস চরমপন্থা, বীভৎস সহিংসতা, আত্মক্ষতির প্ররোচনা বা বাস্তব ক্ষতির হুমকি।',
          },
          {
            label: 'অপব্যবহার ও স্প্যাম',
            text: 'বিদ্বেষমূলক বক্তব্য, হয়রানি, ব্যক্তিগত তথ্য ফাঁস, ছদ্মবেশ, প্রতারণামূলক স্প্যাম বা ম্যালওয়্যার।',
          },
        ],
      },
      {
        id: 'terms-availability',
        number: '06',
        title: '৬. সেবার প্রাপ্যতা ও পরিবর্তন',
        shortTitle: '৬. সেবার প্রাপ্যতা',
        paragraphs: [
          'Next Play Studio সবসময় নির্ভরযোগ্য ভিডিও স্ট্রিমিং ও আপলোড সেবা দিতে সচেষ্ট থাকে, তবে রক্ষণাবেক্ষণ, Firebase আপডেট বা নেটওয়ার্ক সমস্যার কারণে সাময়িকভাবে সেবা বিঘ্নিত হতে পারে।',
          'আমরা প্রয়োজন অনুযায়ী অ্যাপের ফিচার হালনাগাদ, পরিবর্তন বা স্থগিত করার এবং শর্ত ভঙ্গকারী অ্যাকাউন্ট বন্ধ করার অধিকার সংরক্ষণ করি।',
        ],
      },
      {
        id: 'terms-liability',
        number: '07',
        title: '৭. দায়মুক্তি, সীমাবদ্ধতা ও যোগাযোগ',
        shortTitle: '৭. দায়মুক্তি ও যোগাযোগ',
        paragraphs: [
          'আইন অনুযায়ী অনুমোদিত সর্বোচ্চ সীমা পর্যন্ত Next Play "যেমন আছে" (as is) ভিত্তিতে প্রদান করা হয়। তৃতীয় পক্ষের ব্যবহারকারীর পোস্ট করা কনটেন্ট বা পরোক্ষ ক্ষতির জন্য Next Play Studio দায়ী থাকবে না।',
          'ব্যবহারের শর্তাবলী, কপিরাইট নোটিশ বা প্ল্যাটফর্ম সহায়তার জন্য mdsahadathossainsahadatcom@gmail.com ঠিকানায় যোগাযোগ করুন।',
        ],
      },
    ],
  },
  {
    id: 'deletion',
    tabLabel: 'অ্যাকাউন্ট ডিলিট',
    hash: '#deletion',
    documentTitle: 'অ্যাকাউন্ট ও ডেটা ডিলিশন নীতি',
    subtitle:
      'আপনার Next Play অ্যাকাউন্ট এবং সকল ব্যক্তিগত ও ক্রিয়েটর ডেটা স্থায়ীভাবে মুছে ফেলার ধাপে ধাপে নির্দেশনা।',
    effectiveDate: 'নভেম্বর ২০২৬',
    lastUpdated: '২৬ নভেম্বর, ২০২৬',
    lastUpdatedIso: LAST_UPDATED_DATE_ISO,
    sections: [
      {
        id: 'deletion-scope',
        number: '01',
        title: '১. অ্যাকাউন্ট মুছলে যেসব তথ্য স্থায়ীভাবে মুছে যায়',
        shortTitle: '১. কী কী মুছে যাবে',
        paragraphs: [
          'Google Play Data Safety নীতিমালা অনুযায়ী Next Play ব্যবহারকারীরা যেকোনো সময় তাঁদের অ্যাকাউন্ট ও সংশ্লিষ্ট সকল তথ্য স্থায়ীভাবে মুছে ফেলতে পারেন। অ্যাকাউন্ট ডিলিট করলে Firebase Authentication ও Cloud Firestore থেকে আপনার সকল রেকর্ড স্থায়ীভাবে অপসারিত হয় এবং তা আর পুনরুদ্ধার করা যায় না।',
        ],
        listTitle: 'স্থায়ীভাবে মুছে ফেলা তথ্যের তালিকা',
        listItems: [
          {
            label: 'অ্যাকাউন্ট প্রোফাইল ও লগইন রেকর্ড',
            text: 'আপনার নাম, ইমেল ঠিকানা, প্রোফাইল ছবি, ইউনিক ইউজার আইডি এবং Firebase Authentication তথ্য।',
          },
          {
            label: 'আপলোড করা মিডিয়া',
            text: 'আপনার চ্যানেলে আপলোড করা সকল ভিডিও এবং কাস্টম থাম্বনেইল।',
          },
          {
            label: 'কার্যক্রম ও এনগেজমেন্ট হিস্ট্রি',
            text: 'আপনার ওয়াচ হিস্ট্রি, লাইক করা ভিডিও, মন্তব্য এবং চ্যানেল সাবস্ক্রিপশন।',
          },
        ],
      },
      {
        id: 'deletion-methods',
        number: '02',
        title: '২. কীভাবে আপনার Next Play অ্যাকাউন্ট ডিলিট করবেন',
        shortTitle: '২. ডিলিট করার উপায়',
        paragraphs: [
          'নিচের যেকোনো একটি অফিশিয়াল পদ্ধতি অনুসরণ করে আপনি অ্যাকাউন্ট মুছে ফেলতে পারেন। অ্যাপের ভেতর থেকে ডিলিট করলে তাৎক্ষণিকভাবে কার্যকর হয়; আর ইমেলের মাধ্যমে অনুরোধ করলে ৭ কর্মদিবসের মধ্যে সকল ডেটা স্থায়ীভাবে মুছে ফেলা হয়।',
        ],
        deletionMethods: [
          {
            id: 'method-in-app',
            badge: 'পদ্ধতি ১ · অ্যাপের ভেতর তাৎক্ষণিক ডিলিট',
            title: 'সরাসরি Next Play অ্যাপ থেকে ডিলিট করুন',
            summary:
              'যাদের ফোনে Next Play অ্যাপ ইনস্টল ও লগইন করা আছে তাদের জন্য সবচেয়ে দ্রুত মাধ্যম।',
            steps: [
              'আপনার অ্যান্ড্রয়েড ডিভাইসে Next Play অ্যাপটি খুলুন এবং সাইন-ইন অবস্থায় থাকুন।',
              'Profile / Settings → Account Settings → Delete Account মেনুতে যান।',
              'স্থায়ীভাবে মুছে যাওয়া তথ্যের সারসংক্ষেপ দেখে Delete Account নিশ্চিত করুন।',
              'সাথে সাথেই আপনার সেশন বন্ধ হবে এবং প্রোফাইল, ভিডিও, মন্তব্য, লাইক ও ওয়াচ হিস্ট্রি স্থায়ীভাবে মুছে যাবে।',
            ],
            turnaround: 'অ্যাপের ভেতর তাৎক্ষণিক নিশ্চিতকরণ',
          },
          {
            id: 'method-email',
            badge: 'পদ্ধতি ২ · ইমেল ডিলিশন অনুরোধ',
            title: 'ইমেলের মাধ্যমে অ্যাকাউন্ট ডিলিট অনুরোধ করুন',
            summary:
              'আপনি অ্যাপ আনইনস্টল করে থাকলে বা ডিভাইসে প্রবেশ করতে না পারলে এই পদ্ধতি ব্যবহার করুন।',
            steps: [
              `আপনার নিবন্ধিত ইমেল ঠিকানা থেকে ${DELETION_REQUEST_EMAIL} ঠিকানায় একটি ইমেল পাঠান।`,
              `ইমেলের Subject লাইনে লিখুন "${DELETION_EMAIL_SUBJECT}"।`,
              'মালিকানা যাচাইয়ের সুবিধার্থে আপনার ডিসপ্লে নাম বা সাইন-ইন মাধ্যম (Email/Password, Google Sign-In বা Facebook Login) উল্লেখ করুন।',
              'আমাদের টিম অনুরোধটি যাচাই করে ৭ কর্মদিবসের মধ্যে সকল সংশ্লিষ্ট ডেটা স্থায়ীভাবে মুছে ফেলবে।',
            ],
            emailAddress: DELETION_REQUEST_EMAIL,
            emailSubject: DELETION_EMAIL_SUBJECT,
            turnaround: '৭ কর্মদিবসের মধ্যে স্থায়ীভাবে মুছে ফেলা হয়',
          },
        ],
      },
      {
        id: 'deletion-retention',
        number: '03',
        title: '৩. যাচাইকরণ ও আইনি সংরক্ষণ ব্যতিক্রম',
        shortTitle: '৩. যাচাই ও সংরক্ষণ',
        paragraphs: [
          'অননুমোদিত অ্যাকাউন্ট অপসারণ রোধ করতে ইমেল ডিলিশন অনুরোধ অবশ্যই Next Play অ্যাকাউন্টে নিবন্ধিত ইমেল ঠিকানা থেকেই পাঠাতে হবে।',
          'প্রক্রিয়া সম্পন্ন হলে আপনার সকল ব্যক্তিগত তথ্য, আপলোড করা ভিডিও, মন্তব্য, লাইক ও ওয়াচ হিস্ট্রি স্থায়ীভাবে মুছে ফেলা হয়। শুধুমাত্র প্রযোজ্য আইন বা চলমান নিরাপত্তা তদন্তের প্রয়োজনে ন্যূনতম নন-পার্সোনাল লগ সাময়িকভাবে সংরক্ষিত থাকতে পারে।',
        ],
      },
    ],
  },
];

export const FAQ_CATEGORIES_BN: {id: FaqFilterCategory; label: string}[] = [
  {id: 'all', label: 'সব বিষয়'},
  {id: 'privacy', label: 'গোপনীয়তা ও ডেটা'},
  {id: 'content', label: 'কনটেন্ট ও নিরাপত্তা'},
  {id: 'account', label: 'অ্যাকাউন্ট ও ডিলিট'},
];

export const FAQ_ITEMS_BN: FaqItem[] = [
  {
    id: 'faq-data-sale',
    category: 'privacy',
    categoryLabel: 'গোপনীয়তা ও ডেটা',
    question: 'Next Play কি কখনো আমার ব্যক্তিগত তথ্য বিক্রি বা বিনিময় করে?',
    answer:
      'না। Next Play Studio কখনোই তৃতীয় পক্ষ বা ডেটা ব্রোকারের কাছে আপনার ব্যক্তিগত তথ্য বিক্রি, ভাড়া বা বিনিময় করে না। অ্যাকাউন্ট তথ্য Google Firebase-এ সংরক্ষিত থাকে এবং Google AdMob শুধুমাত্র বিজ্ঞাপন দেখানো ও পরিমাপের জন্য ডিভাইসের Advertising ID ব্যবহার করে।',
    relatedTab: 'privacy',
  },
  {
    id: 'faq-encryption-access',
    category: 'privacy',
    categoryLabel: 'গোপনীয়তা ও ডেটা',
    question: 'আমার ব্যক্তিগত অ্যাকাউন্টের তথ্য কে দেখতে পায় এবং তা কীভাবে সুরক্ষিত?',
    answer:
      'সকল অ্যাকাউন্ট তথ্য, অথেনটিকেশন টোকেন ও ভিডিও আপলোড TLS/SSL (HTTPS) দ্বারা এনক্রিপ্টেড এবং Google Firebase সার্ভারে সুরক্ষিত থাকে। ব্যবহারকারীর নিরাপত্তা রিপোর্ট বা আইনি তদন্ত ছাড়া অ্যাডমিনিস্ট্রেটররা কখনোই ব্যক্তিগত তথ্য দেখেন না।',
    relatedTab: 'privacy',
  },
  {
    id: 'faq-child-safety',
    category: 'content',
    categoryLabel: 'কনটেন্ট ও নিরাপত্তা',
    question: 'শিশু নিরাপত্তা ও ক্ষতিকর কনটেন্ট রোধে Next Play কী ব্যবস্থা নেয়?',
    answer:
      'পর্নোগ্রাফি, সন্ত্রাসবাদ, বিদ্বেষমূলক বক্তব্য, হয়রানি, সহিংসতা এবং CSAE/CSAM-এর বিরুদ্ধে Next Play কঠোর জিরো-টলারেন্স নীতি অনুসরণ করে। অ্যাপের Report Video ও Block User বাটনের মাধ্যমে যেকোনো লঙ্ঘন তাৎক্ষণিকভাবে জানানো যায়।',
    relatedTab: 'privacy',
  },
  {
    id: 'faq-copyright-uploads',
    category: 'content',
    categoryLabel: 'কনটেন্ট ও নিরাপত্তা',
    question: 'আমি কি কপিরাইটযুক্ত সিনেমা, গান বা অন্যের ক্লিপ আপলোড করতে পারব?',
    answer:
      'না। আপনার নিজের তৈরি মৌলিক ভিডিওর মালিকানা আপনারই থাকবে, কিন্তু অনুমতি ছাড়া কপিরাইটযুক্ত সিনেমা, গান বা তৃতীয় পক্ষের ভিডিও ক্লিপ আপলোড করা কঠোরভাবে নিষিদ্ধ এবং তা অপসারণ করা হবে।',
    relatedTab: 'terms',
  },
  {
    id: 'faq-auth-methods',
    category: 'account',
    categoryLabel: 'অ্যাকাউন্ট ও ডিলিট',
    question: 'অ্যাপে কোন কোন লগইন মাধ্যম আছে এবং কী কী তথ্য সিঙ্ক হয়?',
    answer:
      'Google Firebase Authentication-এর মাধ্যমে Email/Password, Google Sign-In এবং Facebook Login ব্যবহার করা যায়। প্রোফাইল তৈরি ও সিঙ্কের জন্য নাম, ইমেল, প্রোফাইল ছবি ও ইউজার আইডি এবং Cloud Firestore-এ ওয়াচ হিস্ট্রি, লাইক, মন্তব্য, সাবস্ক্রিপশন ও আপলোড করা ভিডিও সংরক্ষিত থাকে।',
    relatedTab: 'privacy',
  },
  {
    id: 'faq-account-deletion-time',
    category: 'account',
    categoryLabel: 'অ্যাকাউন্ট ও ডিলিট',
    question: 'অ্যাকাউন্ট স্থায়ীভাবে ডিলিট করতে কত সময় লাগে?',
    answer: `অ্যাপের Profile / Settings → Account Settings → Delete Account থেকে সাথে সাথেই অ্যাকাউন্ট মুছে ফেলা যায়। ইমেলে অনুরোধ করলে নিবন্ধিত ইমেল থেকে ${DELETION_REQUEST_EMAIL} ঠিকানায় "${DELETION_EMAIL_SUBJECT}" বিষয়ে পাঠালে ৭ কর্মদিবসের মধ্যে সকল ডেটা স্থায়ীভাবে মুছে ফেলা হয়।`,
    relatedTab: 'deletion',
  },
];

export const APP_SCREENSHOTS_BN: AppScreenshot[] = [
  {
    id: 'screen-home-feed',
    category: 'হোম ও ডিসকভারি',
    title: 'হোম ফিড ও শর্টস শেল্ফ',
    description:
      'All, Trending, Music ও Gaming টপিক অনুযায়ী ভিডিও দেখুন, শর্টস ফিডে যান এবং Home, Shorts, Upload, History ও Profile-এ সহজে যাতায়াত করুন।',
    src: './screenshots/screen-1.jpg',
  },
  {
    id: 'screen-shorts-player',
    category: 'শর্টস অভিজ্ঞতা',
    title: 'ফুল-স্ক্রিন শর্টস প্লেয়ার',
    description:
      'Follow, Like, Comment, Share ও Save বাটন এবং ক্রিয়েটর ও অডিও লিংকসহ ভার্টিক্যাল শর্ট-ফর্ম ভিডিও উপভোগ করুন।',
    src: './screenshots/screen-2.jpg',
  },
  {
    id: 'screen-shorts-comments',
    category: 'কমিউনিটি আলোচনা',
    title: 'মন্তব্য ও মডারেশন শিট',
    description:
      'Top বা Newest অনুযায়ী মন্তব্য সাজান, ক্রিয়েটরের রিপ্লাই দেখুন এবং পরিচ্ছন্ন বটম-শিটে প্রতিক্রিয়া জানান।',
    src: './screenshots/screen-3.jpg',
  },
  {
    id: 'screen-shorts-camera',
    category: 'ক্রিয়েটর স্টুডিও',
    title: 'শর্টস ক্যামেরা ও রেকর্ডিং টুলস',
    description:
      'Flip, Trim, Timer, Flash, Effects এবং যুক্ত করা অডিও ট্র্যাকসহ সরাসরি ১৫, ৩০ বা ৬০ সেকেন্ডের ক্লিপ রেকর্ড করুন।',
    src: './screenshots/screen-4.jpg',
  },
  {
    id: 'screen-sound-popular',
    category: 'অডিও লাইব্রেরি',
    title: 'সাউন্ড ডিটেইলস — জনপ্রিয় রিলস',
    description:
      'একই অরিজিনাল অডিও ব্যবহার করা জনপ্রিয় শর্টস দেখুন, সাউন্ড সেভ করুন অথবা Use This Sound চেপে সাথে সাথে ভিডিও তৈরি করুন।',
    src: './screenshots/screen-5.jpg',
  },
  {
    id: 'screen-sound-recent',
    category: 'অডিও লাইব্রেরি',
    title: 'সাউন্ড ডিটেইলস — সাম্প্রতিক ক্লিপ',
    description:
      'সাম্প্রতিক এনগেজমেন্ট অনুযায়ী সাজানো নতুন শর্টস আবিষ্কার করতে Popular ও Recent ট্যাবের মধ্যে পরিবর্তন করুন।',
    src: './screenshots/screen-6.jpg',
  },
  {
    id: 'screen-upload-details',
    category: 'আপলোড ধাপ',
    title: 'ধাপ ৫: বিবরণ, চ্যাপ্টার ও ট্যাগ',
    description:
      'প্রকাশের আগে টাইমস্ট্যাম্প চ্যাপ্টারসহ বিস্তারিত বিবরণ, হ্যাশট্যাগ ও সার্চ ট্যাগ যুক্ত করুন।',
    src: './screenshots/screen-7.jpg',
  },
  {
    id: 'screen-upload-location',
    category: 'আপলোড ধাপ',
    title: 'ধাপ ৬–৭: লোকেশন ও ক্যাটাগরি',
    description:
      'সঠিক GPS অবস্থান গোপন রেখেই ঐচ্ছিকভাবে শহর বা দেশ যোগ করুন এবং ১২টি ক্যাটাগরি থেকে পছন্দ করুন।',
    src: './screenshots/screen-8.jpg',
  },
  {
    id: 'screen-upload-audience',
    category: 'নিরাপত্তা ও কমপ্লায়েন্স',
    title: 'ধাপ ৮: দর্শক ও বয়সসীমা',
    description:
      'Made for Kids সুইচ এবং All, 13+, 16+, 18+ বয়সসীমা নির্ধারণের মাধ্যমে নিরাপদ ও উপযোগী দর্শক অভিজ্ঞতা নিশ্চিত করুন।',
    src: './screenshots/screen-9.jpg',
  },
  {
    id: 'screen-upload-ai-tools',
    category: 'ক্রিয়েটর স্টুডিও',
    title: 'ধাপ ৯: স্মার্ট ক্রিয়েটর টুলস',
    description:
      'শিরোনাম, বিবরণ, হ্যাশট্যাগ ও ক্যাটাগরি ড্রাফট তৈরির সহায়ক টুলস — ব্যবহারের আগে সবকিছু পর্যালোচনা করা যায়।',
    src: './screenshots/screen-10.jpg',
  },
  {
    id: 'screen-upload-thumbnail',
    category: 'ক্রিয়েটর স্টুডিও',
    title: 'ধাপ ১০: থাম্বনেইল নির্বাচন',
    description:
      'ভিডিও থেকে অটো-ফ্রেম বেছে নিন, গ্যালারি থেকে কাস্টম ছবি দিন অথবা থাম্বনেইল স্টাইল প্রিভিউ করুন।',
    src: './screenshots/screen-11.jpg',
  },
  {
    id: 'screen-upload-visibility',
    category: 'গোপনীয়তা নিয়ন্ত্রণ',
    title: 'ধাপ ১১–১২: দৃশ্যমানতা ও মন্তব্য নিয়ন্ত্রণ',
    description:
      'Public, Unlisted বা Private নির্বাচন করুন এবং অনুপযুক্ত মন্তব্য পর্যালোচনার জন্য আটকে রাখার ফিল্টার সেট করুন।',
    src: './screenshots/screen-12.jpg',
  },
  {
    id: 'screen-upload-publish',
    category: 'আপলোড ধাপ',
    title: 'প্রকাশ ও শর্টস অনুমতি',
    description:
      'সব সেটিংসের সারসংক্ষেপ দেখে অডিও পুনর্ব্যবহার, রিমিক্স ও ক্রেডিট অনুমতি নির্ধারণ করে ড্রাফট বা পাবলিশ করুন।',
    src: './screenshots/screen-13.jpg',
  },
];
