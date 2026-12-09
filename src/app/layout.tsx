import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';
import { siteUrl, siteTitle, siteDescription, siteKeywords, repoUrl, structuredData } from './seo';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: siteKeywords,
  applicationName: 'MaverNote',
  authors: [{ name: 'Vu Tong' }, { name: 'Quoc Le' }],
  creator: 'Vu Tong & Quoc Le',
  category: 'productivity',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'MaverNote',
    title: siteTitle,
    description: siteDescription,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: siteTitle,
    description: siteDescription,
  },
  other: { 'github:repo': repoUrl },
  icons: { icon: (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#09090f',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        <script
          type="application/ld+json"
          // Escape "<" so no value can close the script tag early.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
