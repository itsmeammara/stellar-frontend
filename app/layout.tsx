import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  Geist_Mono,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { Suspense } from 'react';
import { CustomCursor } from '@/components/CustomCursor';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { PageTransition } from '@/components/PageTransition';
import { Preloader } from '@/components/Preloader';
import { SmoothScroll } from '@/components/SmoothScroll';
import { AppProvider } from '@/context/AppContext';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
});

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Stellar Management — New York Real Estate',
  description:
    'Premier New York City residential and commercial real estate ownership, leasing, and property management since 1985.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${cormorant.variable} ${geistMono.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col overflow-x-clip bg-[#ffffff] text-[#111111]">
        <AppProvider>
          <SmoothScroll>
            <div className="film-grain" aria-hidden="true" />
            <CustomCursor />
            <Preloader />
            <Suspense fallback={null}>
              <Navbar />
            </Suspense>
            <main className="flex flex-1 flex-col pt-16">
              <Suspense fallback={null}>
                <PageTransition>{children}</PageTransition>
              </Suspense>
            </main>
            <Footer />
          </SmoothScroll>
        </AppProvider>
      </body>
    </html>
  );
}
