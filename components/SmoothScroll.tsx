'use client';

import Lenis from 'lenis';
import { useEffect, type ReactNode } from 'react';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      autoRaf: true,
    });

    window.__lenis = lenis;

    return () => {
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
