'use client';

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { WaveBlock, WaveWords } from '@/components/WaveText';

export interface StickyPropertyItem {
  title: string;
  subtitle: string;
  image: string;
  href: string;
}

interface StickyFeaturedPropertiesProps {
  items: StickyPropertyItem[];
}

function StickyScrollObserver({
  containerRef,
  itemCount,
  onActiveChange,
}: {
  containerRef: RefObject<HTMLElement | null>;
  itemCount: number;
  onActiveChange: (index: number) => void;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (itemCount <= 1) return;
    const nextIndex = Math.min(
      itemCount - 1,
      Math.max(0, Math.floor(latest * itemCount)),
    );
    onActiveChange(nextIndex);
  });

  return null;
}

export function StickyFeaturedProperties({
  items,
}: StickyFeaturedPropertiesProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (items.length === 0) {
    return null;
  }

  const safeIndex = Math.min(activeIndex, items.length - 1);
  const activeItem = items[safeIndex];

  const scrollToSlide = (targetIndex: number) => {
    const el = containerRef.current;
    if (!el) return;

    const clamped = Math.max(0, Math.min(items.length - 1, targetIndex));
    const rect = el.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(0, el.offsetHeight - window.innerHeight);

    const ratio =
      items.length <= 1
        ? 0
        : clamped === items.length - 1
          ? 1
          : (clamped + 0.2) / items.length;

    const targetY = containerTop + scrollableDistance * ratio;

    if (window.__lenis) {
      window.__lenis.scrollTo(targetY);
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    const prev = safeIndex === 0 ? items.length - 1 : safeIndex - 1;
    scrollToSlide(prev);
  };

  const handleNext = () => {
    const next = (safeIndex + 1) % items.length;
    scrollToSlide(next);
  };

  return (
    <section
      ref={containerRef}
      style={{ height: `${items.length * 100}vh` }}
      className="relative w-full"
    >
      {mounted && (
        <StickyScrollObserver
          containerRef={containerRef}
          itemCount={items.length}
          onActiveChange={setActiveIndex}
        />
      )}
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#0B1B4D] px-6 md:px-12">
        {/* Full-bleed crossfading background */}
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.image}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-full w-full"
            >
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"
        />

        {/* Centered white card */}
        <div className="relative z-10 w-full max-w-md bg-white p-8 text-center text-[#111111] shadow-2xl md:p-10">
          <h2 className="font-sans text-3xl font-light tracking-tight text-[#111111] sm:text-4xl">
            <WaveBlock>
              <WaveWords text="Featured" />
              <WaveWords
                text="properties"
                className="font-serif italic text-[#0B1B4D]"
              />
            </WaveBlock>
          </h2>

          <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden bg-zinc-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeItem.title}-${safeIndex}`}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-full w-full"
              >
                <Image
                  src={activeItem.image}
                  alt={activeItem.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <Link
              href={activeItem.href}
              className="absolute bottom-3 right-3 rounded-full bg-white px-4 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#0B1B4D] shadow-md transition-colors hover:bg-[#0B1B4D] hover:text-white"
            >
              Explore more
            </Link>
          </div>

          <h3 className="mt-6 font-serif text-2xl font-normal text-[#111111]">
            {activeItem.title}
          </h3>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0B1B4D]">
            {activeItem.subtitle}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous property"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-sm text-[#111111] transition-colors hover:border-[#0B1B4D] hover:bg-[#0B1B4D] hover:text-white"
            >
              ←
            </button>
            <span className="font-mono text-xs tracking-[0.2em] text-zinc-500">
              {String(safeIndex + 1).padStart(2, '0')}/
              {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next property"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-sm text-[#111111] transition-colors hover:border-[#0B1B4D] hover:bg-[#0B1B4D] hover:text-white"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
