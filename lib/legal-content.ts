export type LegalTabId = 'privacy' | 'terms' | 'deletion';

export interface SectionListItem {
  label?: string;
  text: string;
}

export interface SectionCallout {
  tone: 'sky' | 'alert';
  title: string;
  body: string;
}

export interface DeletionMethod {
  id: string;
  badge: string;
  title: string;
  summary: string;
  steps: string[];
  emailAddress?: string;
  emailSubject?: string;
  turnaround?: string;
}

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  paragraphs: string[];
  listTitle?: string;
  listItems?: SectionListItem[];
  callout?: SectionCallout;
  deletionMethods?: DeletionMethod[];
}

export interface LegalDocument {
  id: LegalTabId;
  tabLabel: string;
  hash: string;
  documentTitle: string;
  subtitle: string;
  effectiveDate: string;
  lastUpdated: string;
  lastUpdatedIso: string;
  sections: LegalSection[];
}

export const SUPPORT_EMAIL = 'mdsahadathossainsahadatcom@gmail.com';
export const DELETION_REQUEST_EMAIL = SUPPORT_EMAIL;
export const DELETION_EMAIL_SUBJECT = 'Account Deletion Request';
export const EFFECTIVE_DATE_SHORT = 'Nov 2026';
export const EFFECTIVE_DATE_LONG = 'November 2026';
export const LAST_UPDATED_DATE_EN = 'November 26, 2026';
export const LAST_UPDATED_DATE_ISO = '2026-11-26';

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    id: 'privacy',
    tabLabel: 'Privacy Policy',
    hash: '#privacy',
    documentTitle: 'Privacy Policy',
    subtitle:
      'How Next Play Studio collects, protects, and handles account, media, and advertising data for the Next Play Android application.',
    effectiveDate: EFFECTIVE_DATE_LONG,
    lastUpdated: LAST_UPDATED_DATE_EN,
    lastUpdatedIso: LAST_UPDATED_DATE_ISO,
    sections: [
      {
        id: 'privacy-introduction',
        number: '01',
        title: '1. Introduction & Scope',
        shortTitle: '1. Introduction & Scope',
        paragraphs: [
          'This Privacy Policy applies to the Next Play Android video streaming and sharing application, developed and published by Next Play Studio ("we," "our," or "us"). By installing, registering for, or using Next Play, you agree to the collection, storage, and handling of information described in this policy.',
          'We designed this document to give players, creators, parents, and Google Play Store and Google AdMob reviewers a clear, transparent overview of every category of data processed inside the Next Play platform.',
        ],
      },
      {
        id: 'privacy-collection',
        number: '02',
        title: '2. Information We Collect & Authentication',
        shortTitle: '2. Information & Auth',
        paragraphs: [
          'We collect only the account details strictly required for account creation, secure authentication, profile display, and syncing your preferences across sessions. Specifically, we collect your Name, Email Address, Profile Picture, and a unique User ID.',
          'User sign-in is powered by Google Firebase Authentication. Depending on the option you choose, authentication is handled through one of the following supported sign-in methods:',
        ],
        listTitle: 'Authentication & Functional App Data',
        listItems: [
          {
            label: 'Google Firebase Authentication',
            text: 'Supports Email/Password registration, Google Sign-In, and Facebook Login so you can access your account securely.',
          },
          {
            label: 'Cloud Firestore Functional Data',
            text: 'Stores your core in-app activity and creator data, including watch history, liked videos, comments, channel subscriptions, and user-uploaded videos and thumbnails.',
          },
          {
            label: 'Account Sync & Preferences',
            text: 'Maintains your saved playback settings, blocked-account preferences, and creator channel profile details.',
          },
        ],
      },
      {
        id: 'privacy-child-safety',
        number: '03',
        title: '3. Zero-Tolerance Content & Child Safety Policy',
        shortTitle: '3. Child Safety Policy',
        paragraphs: [
          'Next Play enforces a strict zero-tolerance policy against harmful, uncensored, abusive, or illegal content anywhere on the platform. Our community safety standards strictly prohibit pornography and explicit nudity, terrorism and violent extremism, hate speech, targeted harassment, graphic violence, and any form of Child Sexual Abuse and Exploitation (CSAE/CSAM).',
          'Every user has immediate access to built-in Report Video and Block User controls directly inside the application. Community members can flag policy violations or abusive accounts at any time; reported videos and accounts are promptly reviewed by our moderation workflow, permanently removed when violations are confirmed, and escalated to relevant authorities where required by law.',
        ],
        callout: {
          tone: 'alert',
          title: 'Strict Zero-Tolerance Safety Commitment',
          body: 'Any content involving Child Sexual Abuse and Exploitation (CSAE/CSAM), non-consensual sexual material, terrorism, hate speech, or severe harassment results in immediate permanent removal and irreversible account termination.',
        },
      },
      {
        id: 'privacy-advertising',
        number: '04',
        title: '4. Advertising & Third-Party Services (Google AdMob & Firebase)',
        shortTitle: '4. AdMob & Firebase',
        paragraphs: [
          'Next Play operates its core backend infrastructure on Google Firebase (Authentication, Cloud Firestore, and encrypted cloud storage) and serves in-app advertisements through Google AdMob to keep the streaming experience accessible.',
          'Google AdMob may collect and process your device Advertising ID, general network or region signals, and approximate diagnostic and interaction data to deliver, cap, and measure advertisements in compliance with Google Play policies. You can reset or limit ad personalization at any time in your Android device privacy settings.',
        ],
        callout: {
          tone: 'sky',
          title: 'Zero Data-Broker Commitment',
          body: 'We never sell, rent, or trade your personal data to third parties or data brokers.',
        },
      },
      {
        id: 'privacy-security',
        number: '05',
        title: '5. Data Encryption, Security & Privacy Protection',
        shortTitle: '5. Security & Encryption',
        paragraphs: [
          'Protecting your account credentials and uploaded media is a foundational priority. All user account details, authentication tokens, API communications, and video uploads are encrypted in transit using industry-standard TLS/SSL (HTTPS) and encrypted at rest on Google Firebase servers.',
          'Private user account details are strictly protected by server-side access controls and are never accessed, browsed, or inspected by administrators except when strictly necessary to investigate user safety reports, abuse flags, security incidents, or legal compliance obligations.',
        ],
      },
      {
        id: 'privacy-age',
        number: '06',
        title: '6. Age Restriction (13+)',
        shortTitle: '6. Age Restriction (13+)',
        paragraphs: [
          'Next Play is intended solely for users aged 13 years and older. We do not knowingly collect, solicit, or store personal information from children under the age of 13.',
          'If you are a parent or legal guardian and believe that a child under 13 has created an account or submitted personal information on Next Play, please contact us immediately at mdsahadathossainsahadatcom@gmail.com so we can investigate and permanently delete the account and all associated records.',
        ],
      },
      {
        id: 'privacy-rights',
        number: '07',
        title: '7. User Rights & Contact',
        shortTitle: '7. User Rights & Contact',
        paragraphs: [
          'You retain full control over your personal data on Next Play. You have the right to access the profile information associated with your account, update inaccurate details within your profile settings, or request the permanent deletion of your account and all uploaded media, comments, likes, and watch history.',
          'If you have any questions about this Privacy Policy, data protection practices, or privacy rights requests, please reach out to Next Play Studio at mdsahadathossainsahadatcom@gmail.com.',
        ],
      },
    ],
  },
  {
    id: 'terms',
    tabLabel: 'Terms of Service',
    hash: '#terms',
    documentTitle: 'Terms of Service',
    subtitle:
      'Rules governing account responsibility, creator content ownership, copyright compliance, and acceptable use of Next Play.',
    effectiveDate: EFFECTIVE_DATE_LONG,
    lastUpdated: LAST_UPDATED_DATE_EN,
    lastUpdatedIso: LAST_UPDATED_DATE_ISO,
    sections: [
      {
        id: 'terms-acceptance',
        number: '01',
        title: '1. Acceptance of Terms & Eligibility',
        shortTitle: '1. Acceptance & Age',
        paragraphs: [
          'By downloading, accessing, or using the Next Play Android application, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms, please discontinue use of the application.',
          'You must be at least 13 years old to create an account or use Next Play. If you are under the age of majority in your jurisdiction, you confirm that your parent or legal guardian has reviewed and consented to your use of the service.',
        ],
      },
      {
        id: 'terms-accounts',
        number: '02',
        title: '2. User Account Responsibility',
        shortTitle: '2. Account Responsibility',
        paragraphs: [
          'You are responsible for maintaining the confidentiality of your login credentials—whether signing in with Email/Password, Google Sign-In, or Facebook Login—and for all activity occurring under your account.',
          'You agree to provide accurate account details, refrain from impersonating other creators or organizations, and notify Next Play Studio promptly at mdsahadathossainsahadatcom@gmail.com if you suspect unauthorized access to your account.',
        ],
      },
      {
        id: 'terms-ownership',
        number: '03',
        title: '3. Content Ownership & Streaming License',
        shortTitle: '3. Content Ownership',
        paragraphs: [
          'You retain all ownership rights and intellectual property rights to the original videos, thumbnails, and comments you create and upload to Next Play. Next Play Studio does not claim ownership over your original creative works.',
          'By uploading content to Next Play, you grant Next Play Studio a non-exclusive, worldwide, royalty-free, revocable license to host, store, transcode, display, and stream your uploaded videos and thumbnails solely for operating, promoting, and improving the Next Play platform. This license ends when you delete your content or delete your account.',
        ],
      },
      {
        id: 'terms-copyright',
        number: '04',
        title: '4. Strict Prohibition of Copyright Infringement',
        shortTitle: '4. Copyright Policy',
        paragraphs: [
          'You may only upload videos, audio, and thumbnails that you created yourself or for which you hold valid legal rights or permissions. Uploading unauthorized full-length or clipped movies, television broadcasts, commercial music tracks, or other copyrighted third-party clips without explicit authorization is strictly prohibited.',
          'Next Play Studio responds promptly to valid copyright infringement notices and terminates repeat infringers without prior warning. Rightsholders may submit takedown requests to mdsahadathossainsahadatcom@gmail.com with specific video details and proof of ownership.',
        ],
      },
      {
        id: 'terms-community',
        number: '05',
        title: '5. Community Guidelines & Prohibited Conduct',
        shortTitle: '5. Community Guidelines',
        paragraphs: [
          'To keep Next Play safe and welcoming, all users must follow our Community Guidelines. You agree not to upload, share, comment, or promote any of the following:',
        ],
        listItems: [
          {
            label: 'Illegal & Harmful Material',
            text: 'Pornography, sexually explicit content, nudity, or any form of Child Sexual Abuse and Exploitation (CSAE/CSAM).',
          },
          {
            label: 'Violence & Extremism',
            text: 'Terrorism, violent extremism, graphic violence, self-harm encouragement, or threats of real-world harm.',
          },
          {
            label: 'Abuse & Platform Manipulation',
            text: 'Hate speech, harassment, doxxing, impersonation, deceptive spam, malware, or automated scraping.',
          },
        ],
      },
      {
        id: 'terms-availability',
        number: '06',
        title: '6. Service Availability & Modifications',
        shortTitle: '6. Service Availability',
        paragraphs: [
          'Next Play Studio works continuously to keep video streaming, uploads, and community features reliable, but we do not guarantee uninterrupted, error-free availability at all times. Scheduled maintenance, Firebase infrastructure updates, or network conditions may temporarily affect service access.',
          'We reserve the right to update, modify, suspend, or discontinue features of Next Play, or suspend or terminate accounts that violate these Terms of Service or threaten platform safety.',
        ],
      },
      {
        id: 'terms-liability',
        number: '07',
        title: '7. Disclaimers, Liability & Contact',
        shortTitle: '7. Liability & Contact',
        paragraphs: [
          'Next Play is provided on an "as is" and "as available" basis to the fullest extent permitted by applicable law. Next Play Studio is not liable for user-generated content posted by third parties or indirect, incidental, or consequential damages arising from your use of the app.',
          'For questions regarding these Terms of Service, copyright notices, or platform support, contact us at mdsahadathossainsahadatcom@gmail.com.',
        ],
      },
    ],
  },
  {
    id: 'deletion',
    tabLabel: 'Account Deletion',
    hash: '#deletion',
    documentTitle: 'Account & Data Deletion Policy',
    subtitle:
      'Step-by-step instructions to permanently delete your Next Play account and all associated personal and creator data.',
    effectiveDate: EFFECTIVE_DATE_LONG,
    lastUpdated: LAST_UPDATED_DATE_EN,
    lastUpdatedIso: LAST_UPDATED_DATE_ISO,
    sections: [
      {
        id: 'deletion-scope',
        number: '01',
        title: '1. Data Permanently Erased Upon Deletion',
        shortTitle: '1. What Gets Deleted',
        paragraphs: [
          'In accordance with Google Play Data Safety requirements, Next Play users can permanently delete their account and associated records at any time. Account deletion is irreversible and removes your personal profile and creator footprint across Firebase Authentication and Cloud Firestore.',
        ],
        listTitle: 'Associated Data Included in Permanent Deletion',
        listItems: [
          {
            label: 'Account Profile & Auth Record',
            text: 'Your Name, Email Address, Profile Picture, unique User ID, and linked Firebase Authentication credentials.',
          },
          {
            label: 'Uploaded Media',
            text: 'All user-uploaded videos and custom thumbnails hosted under your channel.',
          },
          {
            label: 'Activity & Engagement History',
            text: 'Your watch history, liked videos, posted comments, and channel subscriptions.',
          },
        ],
      },
      {
        id: 'deletion-methods',
        number: '02',
        title: '2. How to Delete Your Next Play Account',
        shortTitle: '2. Deletion Methods',
        paragraphs: [
          'Choose either of the two official deletion methods below. In-app deletion takes effect immediately upon confirmation; email deletion requests are processed and permanently erased within 7 business days.',
        ],
        deletionMethods: [
          {
            id: 'method-in-app',
            badge: 'Method 1 · Immediate In-App Removal',
            title: 'Delete Directly Inside the Next Play App',
            summary:
              'Fastest self-service option for users with active access to the Next Play Android application.',
            steps: [
              'Open the Next Play app on your Android device and ensure you are signed in.',
              'Navigate to Profile / Settings → Account Settings → Delete Account.',
              'Review the permanent erasure summary and confirm permanent deletion.',
              'Your session ends immediately and your profile, videos, comments, likes, and watch history are permanently purged.',
            ],
            turnaround: 'Immediate confirmation in app',
          },
          {
            id: 'method-email',
            badge: 'Method 2 · Email Deletion Request',
            title: 'Request Account Deletion via Email',
            summary:
              'Use this method if you have uninstalled the app or can no longer access your device.',
            steps: [
              `Send an email from your registered Next Play email address to ${DELETION_REQUEST_EMAIL}.`,
              `Set the email subject line to "${DELETION_EMAIL_SUBJECT}".`,
              'Include your display name or registered sign-in method (Email/Password, Google Sign-In, or Facebook Login) to help verify ownership.',
              'Our team will verify the request and permanently erase all associated data within 7 business days.',
            ],
            emailAddress: DELETION_REQUEST_EMAIL,
            emailSubject: DELETION_EMAIL_SUBJECT,
            turnaround: 'Erased within 7 business days',
          },
        ],
      },
      {
        id: 'deletion-retention',
        number: '03',
        title: '3. Verification & Legal Retention Exceptions',
        shortTitle: '3. Verification & Retention',
        paragraphs: [
          'To protect users against unauthorized account removal, email deletion requests must originate from the email address registered to the Next Play account being deleted.',
          'Once completed, all personal data, uploaded videos, comments, likes, and watch history are permanently deleted with no recovery option. Only minimal, non-personal security or legal-compliance logs may be retained briefly where strictly mandated by applicable law or active abuse investigations.',
        ],
      },
    ],
  },
];

export type FaqCategory = 'privacy' | 'content' | 'account';
export type FaqFilterCategory = 'all' | FaqCategory;

export interface FaqItem {
  id: string;
  category: FaqCategory;
  categoryLabel: string;
  question: string;
  answer: string;
  relatedTab?: LegalTabId;
}

export const FAQ_CATEGORIES: {id: FaqFilterCategory; label: string}[] = [
  {id: 'all', label: 'All Topics'},
  {id: 'privacy', label: 'Privacy & Data'},
  {id: 'content', label: 'Content & Safety'},
  {id: 'account', label: 'Accounts & Deletion'},
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-data-sale',
    category: 'privacy',
    categoryLabel: 'Privacy & Data',
    question: 'Does Next Play ever sell or trade my personal data?',
    answer:
      'No. Next Play Studio never sells, rents, or trades your personal data to third parties or data brokers. Account credentials and preferences stay on Google Firebase, while Google AdMob only uses your device Advertising ID and diagnostic signals to serve and measure in-app ads.',
    relatedTab: 'privacy',
  },
  {
    id: 'faq-encryption-access',
    category: 'privacy',
    categoryLabel: 'Privacy & Data',
    question: 'Who can view my private account details and how are they protected?',
    answer:
      'All account credentials, authentication tokens, and video uploads are encrypted in transit with TLS/SSL (HTTPS) and encrypted at rest on Google Firebase servers. Administrators never inspect private user details except when strictly required to investigate user safety reports, abuse flags, or legal compliance matters.',
    relatedTab: 'privacy',
  },
  {
    id: 'faq-child-safety',
    category: 'content',
    categoryLabel: 'Content & Safety',
    question: 'How does Next Play enforce child safety and handle harmful content?',
    answer:
      'Next Play maintains a strict zero-tolerance policy against pornography/nudity, terrorism, hate speech, harassment, violence, and any form of Child Sexual Abuse and Exploitation (CSAE/CSAM). Users can immediately flag violations or isolate abusive accounts using the built-in Report Video and Block User controls, and confirmed violations are permanently removed.',
    relatedTab: 'privacy',
  },
  {
    id: 'faq-copyright-uploads',
    category: 'content',
    categoryLabel: 'Content & Safety',
    question: 'Can I upload copyrighted movies, music tracks, or third-party clips?',
    answer:
      'No. You retain full ownership rights to original videos you create and upload, while granting Next Play a license to stream them on the platform. Uploading unauthorized movies, music, or copyrighted third-party clips without explicit permission is strictly prohibited and subject to immediate removal.',
    relatedTab: 'terms',
  },
  {
    id: 'faq-auth-methods',
    category: 'account',
    categoryLabel: 'Accounts & Deletion',
    question: 'Which sign-in methods are supported and what data is synced?',
    answer:
      'Next Play uses Google Firebase Authentication with Email/Password, Google Sign-In, and Facebook Login. Your Name, Email Address, Profile Picture, and unique User ID are used solely for account access, while Cloud Firestore stores your watch history, liked videos, comments, subscriptions, and uploaded videos/thumbnails.',
    relatedTab: 'privacy',
  },
  {
    id: 'faq-account-deletion-time',
    category: 'account',
    categoryLabel: 'Accounts & Deletion',
    question: 'How do I permanently delete my account and how long does it take?',
    answer: `You can delete your account immediately inside the app under Profile / Settings → Account Settings → Delete Account. If you prefer email removal, send a message from your registered address to ${DELETION_REQUEST_EMAIL} with the subject "${DELETION_EMAIL_SUBJECT}" and all data will be permanently erased within 7 business days.`,
    relatedTab: 'deletion',
  },
];

export interface AppScreenshot {
  id: string;
  category: string;
  title: string;
  description: string;
  src: string;
}

export const APP_SCREENSHOTS: AppScreenshot[] = [
  {
    id: 'screen-home-feed',
    category: 'Home & Discovery',
    title: 'Home Feed & Shorts Shelf',
    description:
      'Browse curated video feeds by topic (All, Trending, Music, Gaming), jump into vertical Shorts, and navigate seamlessly between Home, Shorts, Upload, History, and Profile.',
    src: './screenshots/screen-1.jpg',
  },
  {
    id: 'screen-shorts-player',
    category: 'Shorts Experience',
    title: 'Full-Screen Shorts Player',
    description:
      'Watch vertical short-form videos with instant Follow, Like, Comment, Share, and Save controls alongside creator attribution and audio linking.',
    src: './screenshots/screen-2.jpg',
  },
  {
    id: 'screen-shorts-comments',
    category: 'Community Engagement',
    title: 'Comments & Moderation Sheet',
    description:
      'Sort viewer discussions by Top or Newest, view creator replies, like comments, and interact inside a clean bottom-sheet thread.',
    src: './screenshots/screen-3.jpg',
  },
  {
    id: 'screen-shorts-camera',
    category: 'Creator Studio',
    title: 'Shorts Camera & Recording Tools',
    description:
      'Record 15s, 30s, or 60s clips directly in the app with Flip, Trim, Timer, Flash, Effects, gallery upload, and attached audio tracks.',
    src: './screenshots/screen-4.jpg',
  },
  {
    id: 'screen-sound-popular',
    category: 'Audio Library',
    title: 'Sound Details — Popular Reels',
    description:
      'Explore popular Shorts using an original audio track, save sounds for later, or tap Use This Sound to start recording immediately.',
    src: './screenshots/screen-5.jpg',
  },
  {
    id: 'screen-sound-recent',
    category: 'Audio Library',
    title: 'Sound Details — Recent Clips',
    description:
      'Switch between Popular and Recent tabs to discover the latest community Shorts ranked by recent engagement.',
    src: './screenshots/screen-6.jpg',
  },
  {
    id: 'screen-upload-details',
    category: 'Upload Workflow',
    title: 'Step 5: Details, Chapters & Tags',
    description:
      'Add structured video descriptions with timestamped chapters, searchable hashtags, and discovery tags before publishing.',
    src: './screenshots/screen-7.jpg',
  },
  {
    id: 'screen-upload-location',
    category: 'Upload Workflow',
    title: 'Step 6–7: Location & Category',
    description:
      'Optionally tag a general city or country—while keeping exact GPS coordinates private—and select from 12 content categories.',
    src: './screenshots/screen-8.jpg',
  },
  {
    id: 'screen-upload-audience',
    category: 'Safety & Compliance',
    title: 'Step 8: Audience & Age Restriction',
    description:
      'Built-in Made for Kids toggle and explicit age restriction tiers (All, 13+, 16+, 18+) keep viewer experiences age-appropriate.',
    src: './screenshots/screen-9.jpg',
  },
  {
    id: 'screen-upload-ai-tools',
    category: 'Creator Studio',
    title: 'Step 9: Smart Creator Tools',
    description:
      'Optional creator assistants help draft titles, descriptions, hashtags, and categories—reviewable drafts before anything is applied.',
    src: './screenshots/screen-10.jpg',
  },
  {
    id: 'screen-upload-thumbnail',
    category: 'Creator Studio',
    title: 'Step 10: Thumbnail Selection',
    description:
      'Pick auto-extracted frames from your video, upload custom artwork from your gallery, or preview clean thumbnail styles.',
    src: './screenshots/screen-11.jpg',
  },
  {
    id: 'screen-upload-visibility',
    category: 'Privacy Controls',
    title: 'Step 11–12: Visibility & Comment Controls',
    description:
      'Choose Public, Unlisted, or Private visibility and configure comment permissions including holding potentially inappropriate comments for review.',
    src: './screenshots/screen-12.jpg',
  },
  {
    id: 'screen-upload-publish',
    category: 'Upload Workflow',
    title: 'Ready to Publish & Shorts Permissions',
    description:
      'Review a final summary of your video settings, manage sound reuse, remixing, and creator credit toggles, then save as draft or publish.',
    src: './screenshots/screen-13.jpg',
  },
];


