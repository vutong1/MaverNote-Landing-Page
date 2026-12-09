import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MaverNote',
  description: 'Free, open-source, AI-powered task management and productivity for teams.',
  icons: { icon: (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#09090f',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
