import type { Metadata } from 'next';
import { Montserrat, Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

// Professional heading font
const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

// Highly readable body font
const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

import type { Viewport } from 'next';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Gavari Fastners | Premium Stainless Steel Fastening Solutions',
  description:
    'Trusted Supplier & Trader of Premium SS Fasteners in Mumbai. Exceptional bolts, screws, nuts, washers, studs, and anchors in SS 202, 304, 316, and 410.',
  keywords:
    'Gavari Fastners, Stainless Steel Fasteners, SS Bolts, SS Nuts, SS Screws, Washers, Studs, Mumbai Fastener Trader, SS 304, SS 316, Kumbharwada, Industrial Supply',
  authors: [{ name: 'Gavari Fastners' }],
  robots: 'index, follow',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-[#080a0c] text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <ThemeProvider>
          {/* Header Navigation */}
          <Navbar />

          {/* Core Content */}
          <main className="flex-grow">{children}</main>

          {/* Footer Section */}
          <Footer />

          {/* Sticky Widgets */}
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
