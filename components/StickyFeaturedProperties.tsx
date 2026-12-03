'use client';

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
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

export function StickyFeaturedProperties({
  items,
}: StickyFeaturedPropertiesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cursorActive, setCursorActive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 400, damping: 32 });
  const springY = useSpring(cursorY, { stiffness: 400, damping: 32 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  const reelY = useTransform(
    smoothProgress,
    [0, 1],
    ['0%', `-${Math.max(0, items.length - 1) * 100}%`],
  );

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (items.length <= 1) return;
    const nextIndex = Math.min(
      items.length - 1,
      Math.max(0, Math.floor(latest * items.length)),
    );
    setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
  });

  if (items.length === 0) {
    return null;
  }

  const safeIndex = Math.min(activeIndex, items.length - 1);
  const activeItem = items[safeIndex];

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    cursorX.set(event.clientX);
    cursorY.set(event.clientY);
    if (!cursorActive) {
      setCursorActive(true);
    }
  };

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
      aria-label="Featured properties"
      className="relative w-full"
    >
      <div
        ref={containerRef}
        style={{ height: `${items.length * 100}vh` }}
        className="relative w-full"
      >
        <div
          onMouseEnter={handleMouseMove}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setCursorActive(false)}
          className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#0B1B4D] px-6 md:px-12"
        >
          {/* Custom 'Explore more' cursor pill (desktop only) */}
          <motion.div
            aria-hidden="true"
            style={{ x: springX, y: springY }}
            initial={false}
            animate={{
              scale: cursorActive ? 1 : 0,
              opacity: cursorActive ? 1 : 0,
            }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed left-0 top-0 z-50 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#0B1B4D] shadow-xl md:flex"
          >
            Explore more
          </motion.div>

          {/* Full-bleed crossfading background */}
          <div className="absolute inset-0">
            <AnimatePresence initial={false}>
              <motion.div
                key={`${activeItem.image}-${safeIndex}`}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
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
              <motion.div style={{ y: reelY }} className="h-full w-full">
                {items.map((item, idx) => (
                  <div
                    key={`${item.title}-${idx}`}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </motion.div>

              <Link
                href={activeItem.href}
                className="absolute bottom-3 right-3 z-10 rounded-full bg-white px-4 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#0B1B4D] shadow-md transition-colors hover:bg-[#0B1B4D] hover:text-white"
              >
                Explore more
              </Link>
            </div>

            <div className="mt-6 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`meta-${safeIndex}`}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="font-serif text-2xl font-normal text-[#111111]">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0B1B4D]">
                    {activeItem.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div
              onMouseEnter={() => setCursorActive(false)}
              onMouseLeave={() => setCursorActive(true)}
              className="mt-6 flex items-center justify-between border-t border-black/10 pt-5"
            >
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous property"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/15 text-sm text-[#111111] transition-colors hover:border-[#0B1B4D] hover:bg-[#0B1B4D] hover:text-white"
              >
                ←
              </button>
              <div className="overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`counter-${safeIndex}`}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block font-mono text-xs tracking-[0.2em] text-zinc-500"
                  >
                    {String(safeIndex + 1).padStart(2, '0')} /{' '}
                    {String(items.length).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>
              </div>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next property"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/15 text-sm text-[#111111] transition-colors hover:border-[#0B1B4D] hover:bg-[#0B1B4D] hover:text-white"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
