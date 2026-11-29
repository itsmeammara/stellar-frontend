'use client';

import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useRef, useState, type RefObject } from 'react';

export interface GalleryItem {
  src: string;
  alt: string;
  variant?: 'tall' | 'wide';
  grayscale?: boolean;
}

interface ScrollHorizontalGalleryProps {
  items: GalleryItem[];
  className?: string;
}

function GalleryItems({ items }: { items: GalleryItem[] }) {
  return (
    <>
      {items.map((item, index) => {
        const variant = item.variant ?? (index % 2 === 0 ? 'wide' : 'tall');
        const sizeClass =
          variant === 'tall'
            ? 'w-[260px] md:w-[360px] aspect-[3/4]'
            : 'w-[300px] md:w-[440px] aspect-[4/3]';

        return (
          <div
            key={`${item.alt}-${index}`}
            className={`group relative shrink-0 overflow-hidden rounded-sm bg-zinc-100 ${sizeClass}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 300px, 440px"
              className={`object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
                item.grayscale ? 'grayscale group-hover:grayscale-0' : ''
              }`}
            />
          </div>
        );
      })}
    </>
  );
}

function ScrollHorizontalTrack({
  containerRef,
  items,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
  items: GalleryItem[];
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rawX = useTransform(scrollYProgress, [0, 1], ['4%', '-28%']);
  const x = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.5 });

  return (
    <motion.div
      style={{ x }}
      className="flex w-max items-center gap-6 will-change-transform md:gap-8"
    >
      <GalleryItems items={items} />
    </motion.div>
  );
}

export function ScrollHorizontalGallery({
  items,
  className = '',
}: ScrollHorizontalGalleryProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={ref} className={`w-full overflow-hidden ${className}`}>
      {mounted ? (
        <ScrollHorizontalTrack containerRef={ref} items={items} />
      ) : (
        <div className="flex w-max items-center gap-6 md:gap-8">
          <GalleryItems items={items} />
        </div>
      )}
    </div>
  );
}
