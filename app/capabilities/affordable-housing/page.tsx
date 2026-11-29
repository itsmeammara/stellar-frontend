'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { Reveal } from '@/components/Reveal';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { WaveBlock, WaveWords } from '@/components/WaveText';

interface ScrollZoom3DImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

function ScrollZoom3DImageInner({
  containerRef,
  src,
  alt,
  priority,
  sizes,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [3, -3]);
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <motion.div
      style={{ scale, rotateX, y, transformPerspective: 1000 }}
      className="relative h-full w-full will-change-transform"
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes ?? '100vw'}
        className="object-cover"
      />
    </motion.div>
  );
}

function ScrollZoom3DImage({
  src,
  alt,
  className = '',
  priority = false,
  sizes,
}: ScrollZoom3DImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {mounted ? (
        <ScrollZoom3DImageInner
          containerRef={containerRef}
          src={src}
          alt={alt}
          priority={priority}
          sizes={sizes}
        />
      ) : (
        <div className="relative h-full w-full">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes ?? '100vw'}
            className="object-cover"
          />
        </div>
      )}
    </div>
  );
}

const CAPABILITY_CARDS = [
  {
    title: 'Acquisitions & Investments',
    href: '/capabilities/acquisitions-and-investments',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Asset Management',
    href: '/capabilities/asset-management',
    image:
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Leasing & Operations',
    href: '/capabilities/leasing-and-operations',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Development & Construction',
    href: '/capabilities/development-and-construction',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Affordable Housing',
    href: '/capabilities/affordable-housing',
    image:
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=900&q=85',
  },
];

export default function AffordableHousingPage() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.2);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(1);
      return;
    }
    setScrollProgress(Math.min(1, Math.max(0.15, el.scrollLeft / maxScroll)));
  };

  const scrollCarousel = (direction: 'left' | 'right') => {
    const el = carouselRef.current;
    if (!el) return;
    const distance = el.clientWidth * 0.7;
    el.scrollBy({
      left: direction === 'right' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <main className="bg-white text-[#0B1B4D]">
      {/* 1. Full-Bleed NYC Community Hero */}
      <section className="relative min-h-[85vh] w-full overflow-hidden bg-[#0B1B4D]">
        <div className="absolute inset-0 z-0 h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/affordable-housing-hero.jpg"
            alt="Affordable Housing NYC"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-black/35 to-black/25"
        />

        <div className="relative z-20 mx-auto flex min-h-[85vh] max-w-[1440px] flex-col justify-end px-6 pb-16 pt-32 md:px-14 md:pb-24">
          <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <h1 className="text-5xl font-medium leading-[0.98] tracking-tight text-white sm:text-6xl md:text-8xl">
                <WaveWords text="Affordable" className="block" />
                <WaveWords text="Housing" className="block" />
              </h1>
            </div>
            <div className="md:col-span-5 md:pb-2">
              <Reveal delay={0.2}>
                <p className="max-w-md text-base leading-relaxed text-white/90 md:text-lg">
                  We combine decades of public-private partnership experience with hands-on
                  stewardship to preserve, modernize, and expand quality affordable housing across
                  New York City&apos;s neighborhoods.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR APPROACH Centered Statement */}
      <section className="bg-white px-6 py-24 md:px-14 md:py-36">
        <div className="mx-auto max-w-5xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 font-mono text-xs uppercase tracking-[0.28em] text-[#0B1B4D]"
          >
            OUR APPROACH
          </motion.p>
          <h2 className="font-sans text-3xl font-light leading-[1.22] tracking-tight text-[#111111] sm:text-5xl md:text-6xl">
            <WaveBlock>
              <WaveWords text="Four" />
              <WaveWords
                text="decades"
                className="font-serif italic text-[#0B1B4D]"
              />
              <WaveWords text="of commitment to New York's" />
              <WaveWords
                text="affordable"
                className="font-serif italic text-[#0B1B4D]"
              />
              <WaveWords text="future" />
            </WaveBlock>
          </h2>
        </div>
      </section>

      {/* 3. We're Redefining What Affordable Housing Looks Like */}
      <section className="bg-white px-6 pb-24 md:px-14 md:pb-32">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-14 grid grid-cols-1 gap-8 border-t border-[#0B1B4D]/15 pt-12 md:grid-cols-12">
            <div className="md:col-span-6">
              <WaveBlock>
                <h2 className="text-3xl font-medium leading-[1.1] tracking-tight text-[#0B1B4D] sm:text-4xl md:text-5xl">
                  We&apos;re Redefining What Affordable Housing Looks Like
                </h2>
              </WaveBlock>
            </div>
            <div className="flex items-end md:col-span-6">
              <Reveal delay={0.12}>
                <p className="max-w-xl text-base leading-relaxed text-[#0B1B4D]/75 md:text-lg">
                  Great housing should elevate everyday life at every income level. By pairing
                  thoughtful capital improvements with long-term affordability protections, we build
                  resilient communities where residents thrive.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Stat Card (01) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex min-h-[340px] flex-col justify-between rounded-sm bg-[#0B1B4D] p-8 text-white transition-transform duration-500 ease-out hover:-translate-y-1.5 md:p-12"
            >
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium tracking-[0.2em] text-white/60">(01)</span>
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  aria-hidden="true"
                  className="text-white"
                >
                  <path
                    d="M5 16.5L18 6L31 16.5V30H5V16.5Z"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M18 25.2C18 25.2 13 22.1 13 18.7C13 17.1 14.2 16 15.6 16C16.6 16 17.4 16.6 18 17.4C18.6 16.6 19.4 16 20.4 16C21.8 16 23 17.1 23 18.7C23 22.1 18 25.2 18 25.2Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div>
                <p className="text-6xl font-medium tracking-tight md:text-7xl">
                  <AnimatedCounter value={65} suffix="%" />
                </p>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-white/80">
                  Of our residential portfolio is dedicated to affordable and workforce housing
                  across New York City&apos;s five boroughs.
                </p>
              </div>
            </motion.div>

            {/* Stat Card (02) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex min-h-[340px] flex-col justify-between rounded-sm bg-[#F7F7F7] p-8 text-[#0B1B4D] transition-transform duration-500 ease-out hover:-translate-y-1.5 md:p-12"
            >
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium tracking-[0.2em] text-[#0B1B4D]/55">(02)</span>
                <svg
                  width="42"
                  height="24"
                  viewBox="0 0 42 24"
                  fill="none"
                  aria-hidden="true"
                  className="text-[#0B1B4D]"
                >
                  <path
                    d="M4 5L11 12L4 19M17 5L24 12L17 19M30 5L37 12L30 19"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <p className="text-6xl font-medium tracking-tight md:text-7xl">
                  <AnimatedCounter value={440} prefix="$" suffix="M" />
                </p>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-[#0B1B4D]/75">
                  Invested in major building rehabilitations, energy efficiency upgrades, and
                  long-term affordability preservation programs.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. WHAT WE DO + Full-Width NYC Brick Buildings Banner */}
      <section className="bg-white pb-24 md:pb-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14">
          <div className="mb-12 grid grid-cols-1 gap-8 border-t border-[#0B1B4D]/15 pt-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <Reveal>
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#0B1B4D]/65">
                  WHAT WE DO
                </p>
              </Reveal>
              <WaveBlock>
                <h2 className="text-3xl font-medium leading-[1.1] tracking-tight text-[#0B1B4D] sm:text-4xl md:text-5xl">
                  Preserving neighborhoods from the inside out
                </h2>
              </WaveBlock>
            </div>
            <div className="flex items-end md:col-span-7">
              <Reveal delay={0.1}>
                <p className="max-w-2xl text-base leading-relaxed text-[#0B1B4D]/75 md:text-lg">
                  Working closely with city, state, and federal housing agencies, we structure
                  complex preservation transactions, oversee occupied renovations with minimal
                  resident disruption, and maintain buildings to the highest institutional standard.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-6 md:px-14">
          <ScrollZoom3DImage
            src="https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1800&q=85"
            alt="Classic New York City brick residential buildings"
            className="h-[65vh] w-full rounded-sm"
          />
        </div>
      </section>

      {/* 5. WHY WE SUCCEED (Deep Navy Venn Diagram Band) */}
      <section className="bg-[#0B1B4D] px-6 py-24 text-white md:px-14 md:py-36">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-white/65">
                WHY WE SUCCEED
              </p>
            </Reveal>
            <WaveBlock>
              <h2 className="mb-8 text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl md:text-5xl">
                Built on trust, discipline, and neighborhood roots
              </h2>
            </WaveBlock>
            <div className="space-y-6 text-base leading-relaxed text-white/80 md:text-lg">
              <Reveal delay={0.1}>
                <p>
                  Success in affordable housing requires more than financial engineering. It
                  demands deep operational accountability, transparent relationships with regulatory
                  partners, and consistent presence inside every building we manage.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  Because we own and operate our properties for the long term, every capital
                  decision is guided by durability, resident well-being, and enduring neighborhood
                  stability.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="flex items-center justify-center lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[340px] w-[340px] sm:h-[420px] sm:w-[420px]"
            >
              {/* Top Circle: Strategy */}
              <motion.div
                initial={{ opacity: 0, y: -16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="absolute left-1/2 top-0 flex h-48 w-48 -translate-x-1/2 items-start justify-center rounded-full border border-white/35 bg-white/[0.04] pt-9 sm:h-60 sm:w-60 sm:pt-12"
              >
                <span className="text-sm font-medium tracking-wide text-white/95 sm:text-base">
                  Strategy
                </span>
              </motion.div>

              {/* Bottom Left Circle: Integrity */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="absolute bottom-2 left-2 flex h-48 w-48 items-end justify-start rounded-full border border-white/35 bg-white/[0.04] pb-11 pl-10 sm:h-60 sm:w-60 sm:pb-14 sm:pl-12"
              >
                <span className="text-sm font-medium tracking-wide text-white/95 sm:text-base">
                  Integrity
                </span>
              </motion.div>

              {/* Bottom Right Circle: Community */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="absolute bottom-2 right-2 flex h-48 w-48 items-end justify-end rounded-full border border-white/35 bg-white/[0.04] pb-11 pr-8 sm:h-60 sm:w-60 sm:pb-14 sm:pr-10"
              >
                <span className="text-sm font-medium tracking-wide text-white/95 sm:text-base">
                  Community
                </span>
              </motion.div>

              {/* Centered S Monogram */}
              <div className="pointer-events-none absolute left-1/2 top-[54%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-[#0B1B4D] shadow-lg">
                <span className="text-xl font-semibold tracking-tight text-white">S</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Our Capabilities Carousel */}
      <section className="bg-white px-6 py-24 md:px-14 md:py-32">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Reveal>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#0B1B4D]/65">
                  EXPLORE MORE
                </p>
              </Reveal>
              <WaveBlock>
                <h2 className="text-3xl font-medium tracking-tight text-[#0B1B4D] sm:text-4xl md:text-5xl">
                  Our Capabilities
                </h2>
              </WaveBlock>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollCarousel('left')}
                aria-label="Scroll capabilities left"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0B1B4D]/25 text-[#0B1B4D] transition-colors hover:border-[#0B1B4D] hover:bg-[#0B1B4D] hover:text-white"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('right')}
                aria-label="Scroll capabilities right"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0B1B4D]/25 text-[#0B1B4D] transition-colors hover:border-[#0B1B4D] hover:bg-[#0B1B4D] hover:text-white"
              >
                →
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex gap-6 overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CAPABILITY_CARDS.map((card, index) => (
              <motion.div
                key={card.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className="w-[260px] shrink-0 sm:w-[300px] md:w-[320px]"
              >
                <Link
                  href={card.href}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-sm bg-[#0B1B4D]"
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 260px, 320px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#061133]/85 via-[#0B1B4D]/20 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                    <span className="text-lg font-medium leading-snug text-white">
                      {card.title}
                    </span>
                    <span className="ml-3 text-white/80 transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 h-[2px] w-full bg-[#0B1B4D]/15">
            <div
              className="h-full bg-[#0B1B4D] transition-all duration-300"
              style={{ width: `${Math.round(scrollProgress * 100)}%` }}
            />
          </div>
        </div>
      </section>

      {/* 7. Let's Build the Future CTA */}
      <section className="bg-gradient-to-b from-[#D9ECFF] via-[#EEF6FF] to-[#F7FBFF] px-6 py-28 md:px-14 md:py-36">
        <div className="mx-auto max-w-4xl text-center">
          <WaveBlock>
            <h2 className="text-4xl font-medium leading-[1.1] tracking-tight text-[#0B1B4D] sm:text-5xl md:text-6xl">
              Let&apos;s Build the Future
            </h2>
          </WaveBlock>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#0B1B4D]/75 md:text-lg">
              Partner with our team to preserve and expand enduring affordable housing across New
              York City.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#0B1B4D] px-8 py-4 text-sm font-medium tracking-wide text-white transition-all duration-300 hover:bg-[#132B75]"
              >
                <span>Contact us</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
