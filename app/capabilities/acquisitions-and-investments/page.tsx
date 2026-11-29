'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Reveal } from '@/components/Reveal';
import { WaveBlock, WaveWords } from '@/components/WaveText';

const HERO_TEAM_URL =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80';

const OFFICE_BANNER_URL =
  'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=2000&q=85';

const TRUSTED_PARTNERS_ROW_1 = [
  { name: 'APOLLO', sub: 'Global Alternative Asset Manager' },
  { name: 'CAMBA', sub: 'Community Development Partner' },
  { name: 'VORNADO REALTY TRUST', sub: 'Commercial Real Estate' },
];

const TRUSTED_PARTNERS_ROW_2 = [
  { name: 'Goldman Sachs', sub: 'Institutional Capital' },
  { name: 'ROCKPOINT', sub: 'Real Estate Private Equity' },
  { name: 'Gensler', sub: 'Global Architecture & Design' },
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
    href: '/approach',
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

export default function AcquisitionsAndInvestmentsPage() {
  return (
    <div className="overflow-x-clip bg-white text-[#111111]">
      {/* 1. Full-Bleed Editorial Hero */}
      <section className="relative -mt-16 flex min-h-[85vh] flex-col justify-end overflow-hidden bg-[#0B1B4D] px-6 pb-14 pt-36 text-white md:px-12 md:pb-20">
        <div className="absolute inset-0">
          <ScrollZoom3DImage
            src={HERO_TEAM_URL}
            alt="Stellar Management acquisitions and investments team"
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
              Acquisitions &amp;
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
              Investments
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
            We see opportunities where others see obstacles, transforming
            underutilized properties into dynamic residential and commercial
            assets.
          </motion.p>
        </div>
      </section>

      {/* 2. WHY WE SUCCEED Centered Statement */}
      <section className="mx-auto max-w-5xl bg-white px-6 py-24 text-center md:px-12 md:py-32">
        <Reveal>
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.28em] text-[#0B1B4D]">
            WHY WE SUCCEED
          </p>
        </Reveal>

        <h2 className="font-sans text-3xl font-light leading-[1.22] tracking-tight text-[#111111] sm:text-5xl md:text-6xl">
          <WaveBlock>
            <WaveWords text="We" />
            <WaveWords
              text="identify"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="& acquire" />
            <WaveWords
              text="high-potential"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="core-plus and value-add commercial" />
            <WaveWords
              text="properties"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="across New York City" />
          </WaveBlock>
        </h2>
      </section>

      {/* 3. Building Value Through Strategic Acquisitions (Deep Navy Venn Diagram) */}
      <section className="w-full bg-[#0B1B4D] px-6 py-24 text-white md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="mb-6 font-mono text-xs uppercase tracking-[0.28em] text-white/75">
                WHY WE SUCCEED
              </p>
            </Reveal>

            <h2 className="font-sans text-4xl font-light leading-[1.1] tracking-tight text-white sm:text-5xl">
              <WaveBlock>
                <WaveWords text="Building value through" />
                <WaveWords
                  text="strategic"
                  className="font-serif italic text-white/95"
                />
                <WaveWords text="acquisitions" />
              </WaveBlock>
            </h2>

            <Reveal delay={0.1}>
              <p className="mt-8 text-sm leading-relaxed text-white/80 sm:text-base">
                With the financial strength of a large institutional investor
                and the agility of an entrepreneurial owner-operator, we execute
                complex transactions with speed, certainty, and precision.
              </p>
              <p className="mt-5 text-sm leading-relaxed text-white/80 sm:text-base">
                Since 2010, we have successfully completed over $3.3 billion in
                acquisitions and secured $10 billion in debt financing—creating
                enduring value across Manhattan and the outer boroughs.
              </p>
            </Reveal>
          </div>

          {/* 3-Circle Overlapping Venn Diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center lg:col-span-6"
          >
            <div className="group relative flex h-[340px] w-[340px] items-center justify-center sm:h-[420px] sm:w-[420px]">
              {/* Top Circle: Speed */}
              <div className="absolute top-0 flex h-[210px] w-[210px] items-start justify-center rounded-full border border-white/40 pt-9 transition-all duration-500 group-hover:border-white/75 group-hover:bg-white/[0.04] sm:h-[260px] sm:w-[260px] sm:pt-12">
                <span className="font-serif text-xl italic text-white sm:text-2xl">
                  Speed
                </span>
              </div>

              {/* Bottom-Left Circle: Precision */}
              <div className="absolute bottom-0 left-0 flex h-[210px] w-[210px] items-end justify-start rounded-full border border-white/40 pb-12 pl-10 transition-all duration-500 group-hover:border-white/75 group-hover:bg-white/[0.04] sm:h-[260px] sm:w-[260px] sm:pb-14 sm:pl-12">
                <span className="font-serif text-xl italic text-white sm:text-2xl">
                  Precision
                </span>
              </div>

              {/* Bottom-Right Circle: Flexibility */}
              <div className="absolute bottom-0 right-0 flex h-[210px] w-[210px] items-end justify-end rounded-full border border-white/40 pb-12 pr-9 transition-all duration-500 group-hover:border-white/75 group-hover:bg-white/[0.04] sm:h-[260px] sm:w-[260px] sm:pb-14 sm:pr-11">
                <span className="font-serif text-xl italic text-white sm:text-2xl">
                  Flexibility
                </span>
              </div>

              {/* Centered S Monogram */}
              <div className="relative z-10 mt-6 flex h-14 w-14 items-center justify-center rounded-full border border-white/50 bg-[#0B1B4D] font-serif text-2xl font-light text-white shadow-lg">
                S
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. WHAT WE DO + Full-Width Office Banner */}
      <section className="mx-auto max-w-5xl bg-white px-6 py-24 text-center md:px-12 md:py-32">
        <Reveal>
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.28em] text-[#0B1B4D]">
            WHAT WE DO
          </p>
        </Reveal>

        <h2 className="font-sans text-3xl font-light leading-[1.22] tracking-tight text-[#111111] sm:text-5xl md:text-6xl">
          <WaveBlock>
            <WaveWords text="We're" />
            <WaveWords
              text="experts"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="at seeing beyond what a" />
            <WaveWords
              text="property"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="is today and" />
            <WaveWords
              text="envisioning"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="what it can truly become." />
          </WaveBlock>
        </h2>
      </section>

      <ScrollZoom3DImage
        src={OFFICE_BANNER_URL}
        alt="Modern Stellar Management investment desk office"
        sizes="100vw"
        className="h-[65vh] w-full border-y border-black/10 bg-zinc-100"
      />

      {/* 5. A Legacy of Scalable Investments ($2B & $10B Split Cards) */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <h2 className="font-sans text-4xl font-light leading-[1.1] tracking-tight text-[#111111] sm:text-5xl lg:col-span-6">
            <WaveBlock>
              <WaveWords text="A legacy of scalable" />
              <WaveWords
                text="investments"
                className="font-serif italic text-[#0B1B4D]"
              />
              <WaveWords text="and financial" />
              <WaveWords
                text="expertise"
                className="font-serif italic text-[#0B1B4D]"
              />
            </WaveBlock>
          </h2>

          <Reveal className="lg:col-span-6 lg:pl-12">
            <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
              Our track record reflects not just what we&apos;ve built, but how
              we&apos;ve strengthened the fabric of the city.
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
                <path d="M3 10.5L12 3l9 7.5V21H3V10.5z" />
                <path d="M9 21v-6h6v6" />
              </svg>
              <span className="font-mono text-xs text-white/65">(01)</span>
            </div>

            <div className="mt-12">
              <p className="font-serif text-6xl font-light text-white sm:text-7xl">
                <AnimatedCounter value={2} prefix="$" suffix="B" />
              </p>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.22em] text-white/75">
                In acquisitions since 2011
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
                <circle cx="12" cy="12" r="9" />
                <path d="M14.5 9a2.5 2.5 0 0 0-5 0c0 2 5 1.5 5 4a2.5 2.5 0 0 1-5 0M12 6.5v11" />
              </svg>
              <span className="font-mono text-xs text-zinc-400">(02)</span>
            </div>

            <div className="mt-12">
              <p className="font-serif text-6xl font-light text-[#0B1B4D] sm:text-7xl">
                <AnimatedCounter value={10} prefix="$" suffix="B" />
              </p>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
                In debt financing
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. TRUSTED PARTNERS (Deep Navy 2x3 Grid) */}
      <section className="w-full bg-[#0B1B4D] px-6 py-24 text-white md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <p className="mb-6 font-mono text-xs uppercase tracking-[0.28em] text-white/75">
                TRUSTED PARTNERS
              </p>
            </Reveal>

            <h2 className="font-sans text-3xl font-light leading-[1.2] tracking-tight text-white sm:text-5xl md:text-6xl">
              <WaveBlock>
                <WaveWords text="Our success is built on strong, strategic" />
                <WaveWords
                  text="partnerships"
                  className="font-serif italic text-white/95"
                />
                <WaveWords text="that align with our" />
                <WaveWords
                  text="vision"
                  className="font-serif italic text-white/95"
                />
              </WaveBlock>
            </h2>

            <Reveal delay={0.1}>
              <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                Collaborating with leading financial institutions, community
                organizations, and architectural visionaries across New York.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 border-y border-white/20">
            <div className="grid divide-y divide-white/20 border-b border-white/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {TRUSTED_PARTNERS_ROW_1.map((partner, index) => (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group px-6 py-12 text-center transition-opacity hover:opacity-90"
                >
                  <p className="font-serif text-2xl font-light tracking-wider text-white transition-transform duration-300 group-hover:scale-105 sm:text-3xl">
                    {partner.name}
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/65">
                    {partner.sub}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="grid divide-y divide-white/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {TRUSTED_PARTNERS_ROW_2.map((partner, index) => (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group px-6 py-12 text-center transition-opacity hover:opacity-90"
                >
                  <p className="font-serif text-2xl font-light tracking-wider text-white transition-transform duration-300 group-hover:scale-105 sm:text-3xl">
                    {partner.name}
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/65">
                    {partner.sub}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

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

          <div className="mt-14 flex gap-6 overflow-x-auto pb-4">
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
