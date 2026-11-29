'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Reveal } from '@/components/Reveal';
import { WaveBlock, WaveWords } from '@/components/WaveText';

const HERO_INTERIOR_URL =
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85';

const LOUNGE_BANNER_URL =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85';

const CAPABILITY_CARDS = [
  {
    title: 'Acquisitions & Investments',
    href: '/capabilities/acquisitions-and-investments',
    imageUrl:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Asset Management',
    href: '/capabilities/asset-management',
    imageUrl:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Leasing & Operations',
    href: '/capabilities/leasing-and-operations',
    imageUrl:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Development & Construction',
    href: '/approach',
    imageUrl:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Affordable Housing',
    href: '/approach',
    imageUrl:
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1000&q=85',
  },
];

interface ScrollZoom3DImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

function ScrollZoom3DImage({
  src,
  alt,
  sizes,
  priority = false,
  className = '',
}: ScrollZoom3DImageProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const rotateX = useTransform(scrollYProgress, [0, 1], [3, -3]);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden [perspective:1200px] ${className}`}
    >
      <motion.div
        style={{ scale, y, rotateX }}
        className="relative h-full w-full transform-gpu will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}

export default function LeasingAndOperationsPage() {
  const [capProgress, setCapProgress] = useState(0.35);
  const capSliderRef = useRef<HTMLDivElement | null>(null);

  const handleCapabilitiesScroll = () => {
    const el = capSliderRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setCapProgress(1);
      return;
    }
    setCapProgress(
      Math.max(0.2, Math.min(1, 0.2 + (el.scrollLeft / maxScroll) * 0.8)),
    );
  };

  return (
    <div className="overflow-x-clip bg-white text-[#111111]">
      {/* 1. Full-Bleed Luxury Interior Hero */}
      <section className="relative -mt-16 flex min-h-[85vh] flex-col justify-end overflow-hidden bg-[#0B1B4D] px-6 pb-14 pt-36 text-white md:px-12 md:pb-20">
        <div className="absolute inset-0">
          <ScrollZoom3DImage
            src={HERO_INTERIOR_URL}
            alt="Luxury dark-navy residential lounge interior"
            priority
            sizes="100vw"
            className="h-full w-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/35"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-end">
          <h1 className="max-w-3xl font-sans text-4xl font-light leading-[1.04] tracking-tight text-white sm:text-6xl md:text-7xl">
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              Leasing &amp;
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="block font-serif italic font-light"
            >
              Operations
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="max-w-md text-sm leading-relaxed text-white/90 sm:text-base"
          >
            We maximize property value by taking a personal, hands-on approach
            to property management.
          </motion.p>
        </div>
      </section>

      {/* 2. WHAT WE DO Centered Statement */}
      <section className="mx-auto max-w-5xl bg-white px-6 py-24 text-center md:px-12 md:py-32">
        <Reveal>
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.28em] text-[#0B1B4D]">
            WHAT WE DO
          </p>
        </Reveal>

        <h2 className="font-sans text-3xl font-light leading-[1.22] tracking-tight text-[#111111] sm:text-5xl md:text-6xl">
          <WaveBlock>
            <WaveWords text="We're not just managing properties, we're" />
            <WaveWords
              text="caring"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="for the" />
            <WaveWords
              text="places"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="where" />
            <WaveWords
              text="people"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="live and work" />
          </WaveBlock>
        </h2>
      </section>

      {/* 3. Service That Scales. Care That Stays Local. (Split Stat Cards) */}
      <section className="border-t border-black/10 bg-white px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <h2 className="font-sans text-4xl font-light leading-[1.08] tracking-tight text-[#111111] sm:text-5xl lg:col-span-6">
              <WaveBlock>
                <WaveWords text="Service" />
                <WaveWords
                  text="that scales."
                  className="font-serif italic text-[#0B1B4D]"
                />
                <br />
                <WaveWords text="Care that stays local." />
              </WaveBlock>
            </h2>

            <Reveal className="lg:col-span-6 lg:pl-12">
              <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
                For us, property management is about fostering strong
                relationships, supporting vibrant communities, and being a
                responsive, reliable presence in the neighborhoods we serve.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {/* Card 01: Deep Navy */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex min-h-[340px] flex-col justify-between bg-[#0B1B4D] p-8 text-white transition-transform duration-500 hover:-translate-y-1.5 sm:p-12"
            >
              <div className="flex items-start justify-between">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-8 w-8 text-white"
                >
                  <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1" />
                </svg>
                <span className="font-mono text-xs text-white/65">(01)</span>
              </div>

              <div className="mt-12">
                <p className="font-serif text-6xl font-light text-white sm:text-7xl">
                  <AnimatedCounter value={13000} />
                </p>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.22em] text-white/75">
                  Residential units and growing
                </p>
              </div>
            </motion.div>

            {/* Card 02: Soft Gray */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex min-h-[340px] flex-col justify-between bg-[#F7F7F7] p-8 text-[#111111] transition-transform duration-500 hover:-translate-y-1.5 sm:p-12"
            >
              <div className="flex items-start justify-between">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-8 w-8 text-[#0B1B4D]"
                >
                  <path d="M4 21V5h7v16M11 9h9v12M7 9h1m-1 4h1m-1 4h1m7-4h1m-1 4h1" />
                </svg>
                <span className="font-mono text-xs text-zinc-400">(02)</span>
              </div>

              <div className="mt-12">
                <p className="font-serif text-6xl font-light text-[#0B1B4D] sm:text-7xl">
                  <AnimatedCounter value={3} prefix="$" suffix="M" />
                </p>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
                  Sq. ft. of office &amp; retail
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. WHY WE SUCCEED Centered Statement + CTA */}
      <section className="border-t border-black/10 bg-white px-6 py-24 text-center md:px-12 md:py-32">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <p className="mb-8 font-mono text-xs uppercase tracking-[0.28em] text-[#0B1B4D]">
              WHY WE SUCCEED
            </p>
          </Reveal>

          <h2 className="font-sans text-3xl font-light leading-[1.22] tracking-tight text-[#111111] sm:text-5xl md:text-6xl">
            <WaveBlock>
              <WaveWords text="Creating" />
              <WaveWords
                text="exceptional"
                className="font-serif italic text-[#0B1B4D]"
              />
              <WaveWords text="places to live & work is at the heart of" />
              <WaveWords
                text="everything"
                className="font-serif italic text-[#0B1B4D]"
              />
              <WaveWords text="we do" />
            </WaveBlock>
          </h2>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              Whether it&apos;s leasing a home, maintaining a commercial space,
              or revitalizing a historic building, our approach is built on
              personal service, deep local market knowledge &amp; technological
              efficiency.
            </p>
            <div className="mt-10">
              <Link
                href="/properties"
                className="inline-flex items-center gap-3 rounded-full bg-[#0B1B4D] px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#13296b]"
              >
                <span>Explore availabilities</span>
                <span>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Full-Width Luxury Resident Lounge Banner */}
      <ScrollZoom3DImage
        src={LOUNGE_BANNER_URL}
        alt="Modern New York residential amenity lounge interior"
        sizes="100vw"
        className="h-[65vh] w-full border-y border-black/10 bg-zinc-100"
      />

      {/* 6. Our Capabilities Carousel */}
      <section className="bg-white px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-sans text-4xl font-light tracking-tight text-[#111111] sm:text-6xl">
              <WaveBlock>
                <WaveWords text="Our" />
                <WaveWords
                  text="capabilities"
                  className="font-serif italic text-[#0B1B4D]"
                />
              </WaveBlock>
            </h2>
            <Reveal>
              <p className="max-w-sm text-sm leading-relaxed text-zinc-600 sm:text-base">
                A full-service, hands-on approach to New York real estate.
              </p>
            </Reveal>
          </div>

          <div
            ref={capSliderRef}
            onScroll={handleCapabilitiesScroll}
            className="mt-14 flex gap-6 overflow-x-auto pb-4 [scrollbar-width:none]"
          >
            {CAPABILITY_CARDS.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="w-[260px] shrink-0 sm:w-[280px]"
              >
                <Link
                  href={card.href}
                  className="group relative block aspect-[3/4] w-full overflow-hidden rounded-sm bg-zinc-100"
                >
                  <Image
                    src={card.imageUrl}
                    alt={card.title}
                    fill
                    sizes="280px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1B4D]/85 via-[#0B1B4D]/20 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-white">
                    <h3 className="font-serif text-2xl font-light leading-snug text-white">
                      {card.title}
                    </h3>
                    <span className="font-mono text-sm text-white transition-transform duration-300 group-hover:translate-x-1.5">
                      →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 h-px w-full bg-black/15">
            <div
              style={{ width: `${capProgress * 100}%` }}
              className="h-full bg-[#0B1B4D] transition-all duration-300"
            />
          </div>
        </div>
      </section>

      {/* 7. Let's Build the Future (Sky-Gradient CTA) */}
      <section className="w-full bg-gradient-to-b from-[#D9ECFF] via-[#EEF6FF] to-[#F7FBFF] px-6 py-28 text-center md:px-12 md:py-36">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl"
        >
          <h2 className="font-sans text-4xl font-light leading-[1.08] tracking-tight text-[#111111] sm:text-6xl">
            <WaveBlock>
              <WaveWords text="Let's build" />
              <br />
              <WaveWords text="the" />
              <WaveWords
                text="future"
                className="font-serif italic text-[#0B1B4D]"
              />
            </WaveBlock>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-zinc-600 sm:text-base">
            Whether it&apos;s home, work, or something bigger – let&apos;s
            explore what&apos;s possible
          </p>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#0B1B4D] px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#13296b]"
            >
              <span>Contact us</span>
              <span>→</span>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
