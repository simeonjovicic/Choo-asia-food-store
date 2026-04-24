import type { Metadata } from 'next';
import { DM_Sans, Noto_Serif_SC } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const notoSerifSC = Noto_Serif_SC({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['700', '900'],
});

export const metadata: Metadata = {
  title: 'CHOO Foodstore',
  description: 'Your East Asian Neighbourhood Market',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${notoSerifSC.variable}`}>
      <body>{children}</body>
    </html>
  );
}
