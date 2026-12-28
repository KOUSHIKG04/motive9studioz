import type { Metadata, Viewport } from 'next';
import { Inter, Caveat } from 'next/font/google';
import type { ReactNode } from 'react';
import { SITE } from '@/lib/site';
import './globals.css';

// Listed one by one so that nested bold text stops at 800, as designed. The full range goes to 900.
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
});
const caveat = Caveat({ subsets: ['latin'], weight: '600', variable: '--font-caveat' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: '/' },
  icons: { icon: { url: '/assets/logo/m9-black.svg', type: 'image/svg+xml' } },
  openGraph: {
    type: 'website',
    url: '/',
    title: SITE.title,
    description: SITE.description,
    images: [{ url: '/assets/og.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#FFF21A' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
