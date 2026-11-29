'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { Reveal } from '@/components/Reveal';
import { ScrollHorizontalGallery } from '@/components/ScrollHorizontalGallery';
import { WaveBlock, WaveWords } from '@/components/WaveText';

const HERO_COMMUNITY_URL =
  'https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&w=2000&q=85';

const LIFESTYLE_BANNER_URL =
  'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=2000&q=85';

const FOUNDER_PORTRAIT_URL =
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1400&q=85';

const TALK_LEFT_IMAGE =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85';

const TALK_RIGHT_IMAGE =
  'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=900&q=85';

const PEOPLE_FIRST_ITEMS = [
  {
    number: '01',
    text: 'We create homes, offices, and communities designed for real life',
  },
  {
    number: '02',
    text: 'We utilize creative financing that makes housing more accessible',
  },
  {
    number: '03',
    text: 'We collaborate with city leaders to serve all New Yorkers',
  },
];

const CORE_VALUES = [
  {
    title: 'People first',
    description:
      'Being family-owned means we lead with care – for our residents, teams, and communities.',
    imageUrl:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85',
    alt: 'Stellar Management New York team and office',
  },
  {
    title: 'Unwavering integrity',
    description:
      'We uphold the highest ethical standards, ensuring transparency, accountability, and responsible decision-making.',
    imageUrl:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1400&q=85',
    alt: 'Classic New York City building facade',
  },
  {
    title: 'Forward thinking',
    description:
      'We embrace smart investments, sustainability, and innovation to build for today and tomorrow.',
    imageUrl:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    alt: 'New York rooftop terrace overlooking the skyline',
  },
];

const TRIBUTE_STRIP = [
  {
    src: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=900&q=85',
    alt: 'Historic New York residential street',
    grayscale: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85',
    alt: 'New York apartment block',
    grayscale: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1555109307-f7d9da25c244?auto=format&fit=crop&w=900&q=85',
    alt: 'Warm New York brownstone doorway',
    grayscale: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=900&q=85',
    alt: 'New York skyline architecture',
    grayscale: true,
  },
];

const NONPROFIT_ROW_1 = [
  { name: 'ALS United', sub: 'Greater New York' },
  { name: 'RMHC', sub: 'New York Metro' },
  { name: 'CITY HARVEST', sub: 'Feeding New Yorkers' },
];

const NONPROFIT_ROW_2 = [
  { name: 'Robinhood', sub: 'Fighting Poverty in NYC' },
  { name: 'TEAM FOX', sub: 'Parkinson’s Research' },
  { name: '15+', sub: 'Nonprofits we support' },
];

interface ScrollZoom3DImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

function ScrollZoom3DImageInner({
  containerRef,
  src,
  alt,
  sizes,
  priority,
  imageClassName,
}: ScrollZoom3DImageProps & {
  containerRef: RefObject<HTMLDivElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const rotateX = useTransform(scrollYProgress, [0, 1], [3.5, -3.5]);

  return (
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
        className={`object-cover ${imageClassName ?? ''}`}
      />
    </motion.div>
  );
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden [perspective:1200px] ${className}`}
    >
      {mounted ? (
        <ScrollZoom3DImageInner
          containerRef={ref}
          src={src}
          alt={alt}
          sizes={sizes}
          priority={priority}
          imageClassName={imageClassName}
        />
      ) : (
        <div className="relative h-full w-full">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={`object-cover ${imageClassName}`}
          />
        </div>
      )}
    </div>
  );
}

export default function PurposePage() {
  return (
    <div className="overflow-x-clip bg-white text-[#111111]">
      {/* 1. Full-Bleed NYC Community Hero */}
      <section className="relative -mt-16 flex min-h-[85vh] flex-col justify-end overflow-hidden bg-[#0B1B4D] px-6 pb-14 pt-36 text-white md:px-12 md:pb-20">
        <div className="absolute inset-0">
          <ScrollZoom3DImage
            src={HERO_COMMUNITY_URL}
            alt="New York City neighborhood street community"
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
              Committed to
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="block"
            >
              <span className="font-serif italic font-light">supporting</span>{' '}
              NYC&apos;s
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="block"
            >
              Real Estate Needs
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="max-w-md text-sm leading-relaxed text-white/90 sm:text-base"
          >
            Founded in 1985, Stellar has grown from a boutique real estate firm
            to one of New York City&apos;s most respected owners and developers.
          </motion.p>
        </div>
      </section>

      {/* 2. OUR PURPOSE Centered Statement */}
      <section className="mx-auto max-w-5xl bg-white px-6 py-24 text-center md:px-12 md:py-32">
        <Reveal>
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.28em] text-[#0B1B4D]">
            OUR PURPOSE
          </p>
        </Reveal>

        <h2 className="font-sans text-3xl font-light leading-[1.22] tracking-tight text-[#111111] sm:text-5xl md:text-6xl">
          <WaveBlock>
            <WaveWords text="We" />
            <WaveWords
              text="create"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="and maintain exceptional living and working" />
            <WaveWords
              text="spaces"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="while strengthening the" />
            <WaveWords
              text="communities"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="we serve." />
          </WaveBlock>
        </h2>
      </section>

      {/* 3. Real Estate That Puts People First */}
      <section className="border-t border-black/10 bg-white px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-sans text-4xl font-light leading-[1.1] tracking-tight text-[#111111] sm:text-5xl">
              <WaveBlock>
                <WaveWords text="Real estate that puts" />
                <WaveWords
                  text="people"
                  className="font-serif italic text-[#0B1B4D]"
                />
                <WaveWords text="first" />
              </WaveBlock>
            </h2>
          </div>

          <div className="lg:col-span-7">
            {PEOPLE_FIRST_ITEMS.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-baseline gap-6 border-t border-black/15 py-8 last:border-b"
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0B1B4D]">
                  {item.number}
                </span>
                <p className="font-serif text-2xl font-light leading-snug text-[#111111] sm:text-3xl">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Full-Width NYC Neighborhood Lifestyle Banner */}
      <ScrollZoom3DImage
        src={LIFESTYLE_BANNER_URL}
        alt="New York City neighborhood lifestyle"
        sizes="100vw"
        className="h-[65vh] w-full border-y border-black/10 bg-zinc-100"
      />

      {/* 5. Our Core Values */}
      <section className="bg-white px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-sans text-4xl font-light tracking-tight text-[#111111] sm:text-6xl">
            <WaveBlock>
              <WaveWords text="Our core" />
              <WaveWords
                text="values"
                className="font-serif italic text-[#0B1B4D]"
              />
            </WaveBlock>
          </h2>

          <div className="mt-16 border-t border-black/15">
            {CORE_VALUES.map((value, index) => (
              <motion.div
                key={value.title}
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
                    {value.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-600 sm:text-lg">
                    {value.description}
                  </p>
                </div>

                <ScrollZoom3DImage
                  src={value.imageUrl}
                  alt={value.alt}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="aspect-[16/10] w-full rounded-sm bg-zinc-100 md:col-span-6"
                  imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Tribute to Our Founder (Deep Navy #0B1B4D Band) */}
      <section className="w-full bg-[#0B1B4D] px-6 py-24 text-white md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <p className="mb-6 font-mono text-xs uppercase tracking-[0.28em] text-white/75">
                TRIBUTE TO OUR FOUNDER
              </p>
            </Reveal>

            <h2 className="font-sans text-3xl font-light leading-[1.2] tracking-tight text-white sm:text-5xl md:text-6xl">
              <WaveBlock>
                <WaveWords text="Laurence Gluck, the" />
                <WaveWords
                  text="visionary"
                  className="font-serif italic text-white/95"
                />
                <WaveWords text="behind Stellar, dedicated his career to" />
                <WaveWords
                  text="shaping"
                  className="font-serif italic text-white/95"
                />
                <WaveWords text="the landscape of New York City Real Estate" />
              </WaveBlock>
            </h2>

            <Reveal delay={0.1}>
              <p className="mx-auto mt-8 max-w-3xl text-sm leading-relaxed text-white/80 sm:text-base">
                With a keen eye for value and a commitment to excellence, he
                built a company that continues to thrive under his guiding
                principles. His legacy is reflected in the thousands of homes,
                offices, and commercial spaces that Stellar has revitalized,
                ensuring that every property meets the highest standards of
                quality &amp; sustainability.
              </p>
            </Reveal>
          </div>

          {/* 4-Photo Editorial Strip */}
          <div className="mt-16">
            <ScrollHorizontalGallery items={TRIBUTE_STRIP} />
          </div>

          {/* 50/50 Quote + Portrait Split */}
          <div className="mt-20 grid items-stretch border-y border-white/20 lg:grid-cols-2">
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center md:px-14 md:py-24">
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 font-serif text-xl font-medium text-white">
                S
              </div>

              <motion.blockquote
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-lg font-serif text-2xl font-light leading-relaxed text-white sm:text-3xl"
              >
                &ldquo;Great buildings aren&apos;t just made of steel and stone
                – they&apos;re built on vision, perseverance, and a deep respect
                for the communities they serve.&rdquo;
              </motion.blockquote>

              <p className="mt-8 font-serif text-2xl italic text-white">
                Laurence Gluck
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.22em] text-white/70">
                Founder of Stellar
              </p>
            </div>

            <ScrollZoom3DImage
              src={FOUNDER_PORTRAIT_URL}
              alt="Laurence Gluck portrait"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="min-h-[440px] bg-[#13296b] lg:min-h-[560px]"
              imageClassName="grayscale"
            />
          </div>
        </div>

        {/* 7. STELLAR GIVES (Continuing on Deep Navy #0B1B4D) */}
        <div className="mx-auto mt-28 max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <p className="mb-6 font-mono text-xs uppercase tracking-[0.28em] text-white/75">
                STELLAR GIVES
              </p>
            </Reveal>

            <h2 className="font-sans text-3xl font-light leading-[1.2] tracking-tight text-white sm:text-5xl md:text-6xl">
              <WaveBlock>
                <WaveWords text="Through the Gluck Family Foundation, we" />
                <WaveWords
                  text="support"
                  className="font-serif italic text-white/95"
                />
                <WaveWords text="causes that hit close to" />
                <WaveWords
                  text="home,"
                  className="font-serif italic text-white/95"
                />
                <WaveWords text="making a difference where it matters most" />
              </WaveBlock>
            </h2>

            <Reveal delay={0.1}>
              <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                Since 2014, we&apos;ve donated over $10 million to 20+
                nonprofits advancing healthcare, fighting poverty, supporting
                the arts, and strengthening communities.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 border-y border-white/20">
            <div className="grid divide-y divide-white/20 border-b border-white/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {NONPROFIT_ROW_1.map((partner, index) => (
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
                  className="px-6 py-12 text-center"
                >
                  <p className="font-serif text-3xl font-light tracking-wide text-white sm:text-4xl">
                    {partner.name}
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
                    {partner.sub}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="grid divide-y divide-white/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {NONPROFIT_ROW_2.map((partner, index) => (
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
                  className="px-6 py-12 text-center"
                >
                  <p className="font-serif text-3xl font-light tracking-wide text-white sm:text-4xl">
                    {partner.name}
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
                    {partner.sub}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Let's Talk Real Estate (Framed CTA) */}
      <section className="relative overflow-hidden bg-[#EEF4FA] px-6 py-28 md:px-12 md:py-36">
        <div className="pointer-events-none absolute inset-y-8 left-0 hidden w-44 overflow-hidden rounded-r-sm md:block lg:w-64">
          <ScrollZoom3DImage
            src={TALK_LEFT_IMAGE}
            alt="Glass New York building facade"
            sizes="256px"
            className="h-full w-full"
          />
        </div>
        <div className="pointer-events-none absolute inset-y-8 right-0 hidden w-44 overflow-hidden rounded-l-sm md:block lg:w-64">
          <ScrollZoom3DImage
            src={TALK_RIGHT_IMAGE}
            alt="New York glass architecture"
            sizes="256px"
            className="h-full w-full"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-auto max-w-2xl text-center"
        >
          <h2 className="font-sans text-4xl font-light leading-[1.08] tracking-tight text-[#111111] sm:text-6xl">
            <WaveBlock>
              <WaveWords text="Let's" />
              <WaveWords
                text="talk"
                className="font-serif italic text-[#0B1B4D]"
              />
              <WaveWords text="Real Estate" />
            </WaveBlock>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-zinc-600 sm:text-base">
            Whether you&apos;re looking for a new home, office space, or
            strategic investment, our team is here to help.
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
