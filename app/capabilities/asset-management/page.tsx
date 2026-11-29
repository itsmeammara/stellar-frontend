'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { Reveal } from '@/components/Reveal';
import { ScrollHorizontalGallery } from '@/components/ScrollHorizontalGallery';
import { StickyFeaturedProperties } from '@/components/StickyFeaturedProperties';
import { WaveBlock, WaveWords } from '@/components/WaveText';

const HERO_DUSK_URL =
  'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=2000&q=85';

const RYAN_PORTRAIT_URL =
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1400&q=85';

const HOW_WE_DO_IT = [
  {
    title: 'Performance-driven planning',
    description:
      'We use real-time data and market analysis to drive capital planning, budgeting, and long-term investment strategies.',
    imageUrl:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85',
    alt: 'Hands reviewing financial and architectural plans',
  },
  {
    title: 'Cross-department collaboration',
    description:
      'Asset managers work closely with leasing, operations, and finance teams to align goals and ensure unified decision-making.',
    imageUrl:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=85',
    alt: 'Real estate team collaborating around a conference table',
  },
  {
    title: 'Tenant-centered improvements',
    description:
      'We reinvest thoughtfully in each asset—prioritizing upgrades that improve experience, efficiency, and retention.',
    imageUrl:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    alt: 'Modern outdoor patio and rooftop seating',
  },
  {
    title: 'Active oversight',
    description:
      'From occupancy trends to expense management, we monitor every detail to maximize value across the portfolio.',
    imageUrl:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85',
    alt: 'Smiling real estate team in discussion',
  },
];

const STEWARDSHIP_STRIP = [
  {
    src: 'https://images.unsplash.com/photo-1555109307-f7d9da25c244?auto=format&fit=crop&w=1000&q=85',
    alt: 'Classic New York apartment facade',
  },
  {
    src: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1000&q=85',
    alt: 'Historic stone building entrance',
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85',
    alt: 'New York neighborhood street life and awning',
  },
  {
    src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=85',
    alt: 'Riverside residential architecture',
  },
  {
    src: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1000&q=85',
    alt: 'Manhattan streetscape and architecture',
  },
];

const FEATURED_SLIDES = [
  {
    title: 'One Soho Square',
    subtitle: 'Iconic commercial flagship in SoHo',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85',
    href: '/properties',
  },
  {
    title: 'IP Collection',
    subtitle: 'Luxury waterfront towers in Tribeca',
    image:
      'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1800&q=85',
    href: '/properties',
  },
];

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
    href: '/approach',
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
  imageClassName?: string;
}

function ScrollZoom3DImage({
  src,
  alt,
  sizes,
  priority = false,
  className = '',
  imageClassName = '',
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
          className={`object-cover ${imageClassName}`}
        />
      </motion.div>
    </div>
  );
}

export default function AssetManagementPage() {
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
      {/* 1. Full-Bleed NYC Hero */}
      <section className="relative -mt-16 flex min-h-[85vh] flex-col justify-end overflow-hidden bg-[#0B1B4D] px-6 pb-14 pt-36 text-white md:px-12 md:pb-20">
        <div className="absolute inset-0">
          <ScrollZoom3DImage
            src={HERO_DUSK_URL}
            alt="Warm dusk New York City brick buildings skyline"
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
              Asset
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
              Management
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
            We blend operational insight with strategic planning to unlock
            value, improve performance, and support thriving communities.
          </motion.p>
        </div>
      </section>

      {/* 2. OUR APPROACH Centered Statement */}
      <section className="mx-auto max-w-5xl bg-white px-6 py-24 text-center md:px-12 md:py-32">
        <Reveal>
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.28em] text-[#0B1B4D]">
            OUR APPROACH
          </p>
        </Reveal>

        <h2 className="font-sans text-3xl font-light leading-[1.22] tracking-tight text-[#111111] sm:text-5xl md:text-6xl">
          <WaveBlock>
            <WaveWords text="We take a data-driven approach to" />
            <WaveWords
              text="maximize"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="performance, enhance tenant" />
            <WaveWords
              text="experience"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="and grow long-term" />
            <WaveWords
              text="value."
              className="font-serif italic text-[#0B1B4D]"
            />
          </WaveBlock>
        </h2>
      </section>

      {/* 3. How We Do It (4-Row Editorial List) */}
      <section className="border-t border-black/10 bg-white px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-sans text-4xl font-light tracking-tight text-[#111111] sm:text-6xl">
            <WaveBlock>
              <WaveWords text="How we" />
              <WaveWords
                text="do it"
                className="font-serif italic text-[#0B1B4D]"
              />
            </WaveBlock>
          </h2>

          <div className="mt-16 border-t border-black/15">
            {HOW_WE_DO_IT.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group grid items-center gap-10 border-b border-black/15 py-12 md:grid-cols-12"
              >
                <div className="md:col-span-6">
                  <h3 className="font-serif text-3xl font-light text-[#111111] transition-colors group-hover:text-[#0B1B4D] sm:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-600 sm:text-lg">
                    {item.description}
                  </p>
                </div>

                <ScrollZoom3DImage
                  src={item.imageUrl}
                  alt={item.alt}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="aspect-[16/10] w-full rounded-sm bg-zinc-100 md:col-span-6"
                  imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Strategic Stewardship + Horizontal Staggered Photo Strip */}
      <section className="border-t border-black/10 bg-white px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <h2 className="font-sans text-4xl font-light leading-[1.1] tracking-tight text-[#111111] sm:text-5xl lg:col-span-6">
              <WaveBlock>
                <WaveWords text="Strategic" />
                <WaveWords
                  text="stewardship,"
                  className="font-serif italic text-[#0B1B4D]"
                />
                <WaveWords text="operational excellence, long-term" />
                <WaveWords
                  text="vision"
                  className="font-serif italic text-[#0B1B4D]"
                />
              </WaveBlock>
            </h2>

            <Reveal className="lg:col-span-6 lg:pl-12">
              <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
                As long-term owners and operators, we work across different
                teams and time horizons, balancing today&apos;s performance with
                tomorrow&apos;s potential.
              </p>
            </Reveal>
          </div>

          <div className="mt-14">
            <ScrollHorizontalGallery items={STEWARDSHIP_STRIP} />
          </div>
        </div>
      </section>

      {/* 5. Ryan Jackson Quote (50/50 Split) */}
      <section className="grid border-y border-black/10 bg-white lg:grid-cols-2">
        <div className="flex flex-col items-center justify-center px-8 py-24 text-center md:px-16 md:py-32">
          <Reveal>
            <div className="mx-auto mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-[#0B1B4D]/25 font-serif text-xl font-medium text-[#0B1B4D]">
              S
            </div>
          </Reveal>

          <motion.blockquote
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-lg font-serif text-2xl font-light leading-relaxed text-[#111111] sm:text-3xl"
          >
            &ldquo;You don&rsquo;t manage an asset from a spreadsheet. You
            manage it by knowing the building, the people, and the
            neighborhood&rdquo;
          </motion.blockquote>

          <p className="mt-8 font-serif text-2xl italic text-[#0B1B4D]">
            Ryan Jackson
          </p>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
            Partner
          </p>
        </div>

        <ScrollZoom3DImage
          src={RYAN_PORTRAIT_URL}
          alt="Ryan Jackson executive portrait"
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="min-h-[460px] bg-zinc-100 lg:min-h-[600px]"
        />
      </section>

      {/* 6. Featured Properties Sticky Scroll-Driven Slider */}
      <StickyFeaturedProperties items={FEATURED_SLIDES} />

      {/* 7. Our Capabilities Carousel */}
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

          {/* Thin Progress Bar */}
          <div className="mt-4 h-px w-full bg-black/15">
            <div
              style={{ width: `${capProgress * 100}%` }}
              className="h-full bg-[#0B1B4D] transition-all duration-300"
            />
          </div>
        </div>
      </section>

      {/* 8. Let's Build the Future (Sky-Gradient CTA) */}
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
