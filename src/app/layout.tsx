import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Inter, Newsreader } from 'next/font/google';
import { GlobalChrome } from '@/components/layout/GlobalChrome';
import { SITE_URL } from '@/lib/seo';
import './globals.css';

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

const SITE_TITLE = 'MAISON ALBA — Clean Clinical Skincare & Botanical Rituals';
const SITE_DESCRIPTION =
  'Clinical skincare made with disclosed active percentages and cold-pressed botanicals. Formulated for calm, resilient skin barriers.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | MAISON ALBA',
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'MAISON ALBA',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/images/editorial/hero-campaign-bespoke.jpg',
        width: 1200,
        height: 630,
        alt: 'MAISON ALBA — Clean Clinical Skincare & Botanical Rituals',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/images/editorial/hero-campaign-bespoke.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#FAF7F2',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-alabaster font-sans text-espresso antialiased">
        <GlobalChrome>{children}</GlobalChrome>
      </body>
    </html>
  );
}
