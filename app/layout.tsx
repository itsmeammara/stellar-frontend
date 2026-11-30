import type { Metadata } from 'next';
import { Suspense } from 'react';
import { CustomCursor } from '@/components/CustomCursor';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { PageTransition } from '@/components/PageTransition';
import { Preloader } from '@/components/Preloader';
import { SmoothScroll } from '@/components/SmoothScroll';
import { AppProvider } from '@/context/AppContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'Stellar Management — New York Real Estate',
  description:
    'Premier New York City residential and commercial real estate ownership, leasing, and property management since 1985.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500;1,600&family=Geist+Mono:wght@100..900&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap"
        />
      </head>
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
