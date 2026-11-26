import type {Metadata} from 'next';
import {DM_Sans, Plus_Jakarta_Sans} from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const SITE_TITLE = 'Next Play — Legal & Privacy Center';
const SITE_DESCRIPTION =
  'Official Privacy Policy, Terms of Service, and Account Deletion Portal for the Next Play Android application by Next Play Studio.';

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-white text-slate-700 antialiased selection:bg-sky-100 selection:text-sky-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
