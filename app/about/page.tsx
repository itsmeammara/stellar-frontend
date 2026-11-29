'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Reveal } from '@/components/Reveal';
import { ScrollHorizontalGallery } from '@/components/ScrollHorizontalGallery';
import { WaveBlock, WaveWords } from '@/components/WaveText';

const HERO_AERIAL_URL =
  'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=2000&q=85';

const SKYLINE_BANNER_URL =
  'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=2000&q=85';

const FOUNDER_PORTRAIT_URL =
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1400&q=85';

const TALK_LEFT_IMAGE =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85';

const TALK_RIGHT_IMAGE =
  'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=900&q=85';

const COLLAGE_PHOTOS = {
  brick:
    'https://images.unsplash.com/photo-1555109307-f7d9da25c244?auto=format&fit=crop&w=1200&q=85',
  cafe: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85',
  tower:
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85',
  avenue:
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85',
};

const GALLERY_STRIP = [
  {
    src: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1000&q=85',
    alt: 'Manhattan streetscape and residential architecture',
  },
  {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85',
    alt: 'Modern New York residential interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&w=1000&q=85',
    alt: 'New York neighborhood community life',
  },
  {
    src: 'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1000&q=85',
    alt: 'Queens and outer-borough skyline view',
  },
  {
    src: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1000&q=85',
    alt: 'Lower Manhattan commercial tower facade',
  },
];

const CAPABILITY_CARDS = [
  {
    title: 'Acquisitions & Investments',
    imageUrl:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Asset Management',
    imageUrl:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Leasing & Operations',
    imageUrl:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Development & Construction',
    imageUrl:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Affordable Housing',
    imageUrl:
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1000&q=85',
  },
];

const LATEST_NEWS = [
  {
    publication: 'COMMERCIAL OBSERVER',
    headline:
      'Stellar Management Names Co-CEOs to Lead Next Chapter of New York Growth',
    excerpt:
      'Building on four decades of family-founded stewardship, Stellar’s leadership team expands strategic acquisitions and neighborhood reinvestment.',
    readTime: '4 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85',
  },
  {
    publication: 'NEWS 12 BROOKLYN',
    headline:
      'Park Slope Affordable Housing Initiative Preserves Long-Term Community Roots',
    excerpt:
      'New capital improvements and resident-first programming reinforce Stellar’s commitment to accessible housing across Brooklyn.',
    readTime: '3 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1555109307-f7d9da25c244?auto=format&fit=crop&w=1000&q=85',
  },
];

export default function AboutPage() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(heroProgress, [0, 1], ['0%', '18%']);
  const heroScale = useTransform(heroProgress, [0, 1], [1, 1.1]);

  const skylineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: skylineProgress } = useScroll({
    target: skylineRef,
    offset: ['start end', 'end start'],
  });
  const skylineY = useTransform(skylineProgress, [0, 1], ['-8%', '8%']);

  return (
    <div className="overflow-x-clip bg-white text-[#111111]">
      {/* 1. Full-Bleed NYC Aerial Hero */}
      <section
        ref={heroRef}
        className="relative -mt-16 flex min-h-[85vh] flex-col justify-end overflow-hidden bg-[#0B1B4D] px-6 pb-14 pt-36 text-white md:px-12 md:pb-20"
      >
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            style={{ y: heroY, scale: heroScale }}
            className="relative h-full w-full"
          >
            <Image
              src={HERO_AERIAL_URL}
              alt="Aerial view of New York City brick buildings"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/35"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-end">
          <h1 className="max-w-3xl font-sans text-4xl font-light leading-[1.04] tracking-tight text-white sm:text-6xl md:text-7xl">
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              Rooted in New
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
              York City,{' '}
              <span className="font-serif italic font-light">built</span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="block font-serif italic font-light"
            >
              for New Yorkers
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
            We&apos;re the pulse of NYC, shaping its skyline and neighborhoods
            with the same energy and character that defines the city itself.
          </motion.p>
        </div>
      </section>

      {/* 2. ABOUT US Centered Statement */}
      <section className="mx-auto max-w-5xl bg-white px-6 py-24 text-center md:px-12 md:py-32">
        <Reveal>
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.28em] text-[#0B1B4D]">
            ABOUT US
          </p>
        </Reveal>

        <h2 className="font-sans text-3xl font-light leading-[1.22] tracking-tight text-[#111111] sm:text-5xl md:text-6xl">
          <WaveBlock>
            <WaveWords text="We build, restore and manage" />
            <WaveWords
              text="properties"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="that" />
            <WaveWords
              text="mirror"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="the diversity, history and powerful energy of" />
            <WaveWords
              text="New York City."
              className="font-serif italic text-[#0B1B4D]"
            />
          </WaveBlock>
        </h2>

        <Reveal delay={0.12}>
          <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            From walk-ups to penthouses, downtown offices to commercial towers,
            affordable housing to luxury residences, our portfolio represents
            every layer of urban life.
          </p>
        </Reveal>
      </section>

      {/* 3. Asymmetric Stats & Architectural Photo Collage Grid */}
      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-12 md:pb-32">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Col 1 */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between bg-[#F7F7F7] p-8 sm:p-10"
            >
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
                Apartments
              </span>
              <p className="mt-10 font-serif text-5xl font-light text-[#0B1B4D] sm:text-6xl">
                <AnimatedCounter value={13} suffix="K+" />
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-zinc-100"
            >
              <Image
                src={COLLAGE_PHOTOS.brick}
                alt="Historic New York brick architecture"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </motion.div>
          </div>

          {/* Col 2 */}
          <div className="flex flex-col gap-6 md:mt-12">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-zinc-100"
            >
              <Image
                src={COLLAGE_PHOTOS.cafe}
                alt="New York neighborhood street cafe"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: 0.14,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between bg-[#F7F7F7] p-8 sm:p-10"
            >
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
                Years in business
              </span>
              <p className="mt-10 font-serif text-5xl font-light text-[#0B1B4D] sm:text-6xl">
                <AnimatedCounter value={40} suffix="+" />
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: 0.18,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-zinc-100"
            >
              <Image
                src={COLLAGE_PHOTOS.avenue}
                alt="New York avenue residential block"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </motion.div>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-zinc-100"
            >
              <Image
                src={COLLAGE_PHOTOS.tower}
                alt="New York architectural tower"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: 0.16,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between bg-[#F7F7F7] p-8 sm:p-10"
            >
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
                Employees
              </span>
              <p className="mt-10 font-serif text-5xl font-light text-[#0B1B4D] sm:text-6xl">
                <AnimatedCounter value={500} suffix="+" />
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Building for Today, Investing in Tomorrow */}
      <section className="border-t border-black/10 bg-white px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-sans text-4xl font-light leading-[1.1] tracking-tight text-[#111111] sm:text-5xl">
              <WaveBlock>
                <WaveWords text="Building for today, investing in" />
                <WaveWords
                  text="tomorrow"
                  className="font-serif italic text-[#0B1B4D]"
                />
              </WaveBlock>
            </h2>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-black/15 pb-10"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-[#0B1B4D]">
                Our vision
              </h3>
              <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
                For over 40 years, we have created spaces that serve the people
                and communities of NYC. Our properties are more than just
                addresses — they are homes and workplaces that contribute to the
                city&apos;s vitality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pt-10"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-[#0B1B4D]">
                Our approach
              </h3>
              <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
                We integrate thoughtful amenities and civic-minded planning to
                ensure lasting impact. From acquisition to management, we
                reinvest in our portfolio to keep it vibrant, sustainable, and
                built to endure for generations.
              </p>

              <div className="mt-8">
                <Link
                  href="/approach"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#0B1B4D] px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#13296b]"
                >
                  <span>Discover more</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Full-Width NYC Skyline Parallax Banner */}
      <div
        ref={skylineRef}
        className="relative h-[65vh] w-full overflow-hidden border-y border-black/10 bg-zinc-100"
      >
        <motion.div
          style={{ y: skylineY }}
          className="relative h-full w-full scale-110"
        >
          <Image
            src={SKYLINE_BANNER_URL}
            alt="New York City skyline under blue sky"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </div>

      {/* 6. Tribute to Our Founder (50/50 Split) */}
      <section className="grid border-b border-black/10 bg-white lg:grid-cols-2">
        <div className="flex flex-col items-center justify-center px-8 py-24 text-center md:px-16 md:py-32">
          <Reveal>
            <div className="mx-auto mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-[#0B1B4D]/25 font-serif text-xl font-medium text-[#0B1B4D]">
              S
            </div>
          </Reveal>

          <h2 className="font-sans text-4xl font-light tracking-tight text-[#111111] sm:text-5xl">
            <WaveBlock>
              <WaveWords text="Tribute to our" />
              <WaveWords
                text="founder"
                className="font-serif italic text-[#0B1B4D]"
              />
            </WaveBlock>
          </h2>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-zinc-600 sm:text-base">
              Laurence Gluck, the visionary behind Stellar, dedicated his career
              to shaping the landscape of New York City real estate.
            </p>
            <div className="mt-10">
              <Link
                href="/team"
                className="group inline-flex items-center gap-3 rounded-full bg-[#0B1B4D] px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#13296b]"
              >
                <span>About our founder</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="group relative min-h-[460px] overflow-hidden bg-zinc-100 lg:min-h-[620px]">
          <Image
            src={FOUNDER_PORTRAIT_URL}
            alt="Laurence Gluck founder tribute portrait"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
          />
        </div>
      </section>

      {/* 7. Committed to Transforming New York + Horizontal Photo Strip */}
      <section className="bg-white px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <h2 className="font-sans text-4xl font-light leading-[1.1] tracking-tight text-[#111111] sm:text-5xl lg:col-span-6">
              <WaveBlock>
                <WaveWords text="Committed to" />
                <WaveWords
                  text="transforming"
                  className="font-serif italic text-[#0B1B4D]"
                />
                <WaveWords text="New York for over 4 decades" />
              </WaveBlock>
            </h2>

            <Reveal className="lg:col-span-6 lg:pl-12">
              <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
                Founded in 1985, Stellar has grown from a boutique real estate
                firm to one of New York City&apos;s most respected owners and
                developers.
              </p>
              <div className="mt-6">
                <Link
                  href="/purpose"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#0B1B4D] px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#13296b]"
                >
                  <span>Our Purpose</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="mt-14">
            <ScrollHorizontalGallery items={GALLERY_STRIP} />
          </div>
        </div>
      </section>

      {/* 8. Our Capabilities Carousel */}
      <section className="border-t border-black/10 bg-white px-6 py-24 md:px-12 md:py-32">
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
                  href="/approach"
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

      {/* 9. Latest News */}
      <section className="border-t border-black/10 bg-white px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 className="font-sans text-4xl font-light tracking-tight text-[#111111] sm:text-6xl">
              <WaveBlock>
                <WaveWords text="Latest" />
                <WaveWords
                  text="news"
                  className="font-serif italic text-[#0B1B4D]"
                />
              </WaveBlock>
            </h2>

            <Link
              href="/news"
              className="group inline-flex w-fit items-center gap-2 rounded-full border border-[#0B1B4D]/30 px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#0B1B4D] transition-colors hover:bg-[#0B1B4D] hover:text-white"
            >
              <span>View all news</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          <div className="mt-14 border-t border-black/15">
            {LATEST_NEWS.map((item, index) => (
              <motion.div
                key={item.headline}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Link
                  href="/news"
                  className="group grid items-center gap-8 border-b border-black/15 py-10 md:grid-cols-12"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-zinc-100 md:col-span-4">
                    <Image
                      src={item.imageUrl}
                      alt={item.headline}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="md:col-span-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#0B1B4D]">
                        {item.publication}
                      </span>
                      <span className="font-mono text-base text-[#0B1B4D] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                        ↗
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-normal leading-snug text-[#111111] transition-colors group-hover:text-[#0B1B4D] sm:text-3xl">
                      {item.headline}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600">
                      {item.excerpt}
                    </p>
                    <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                      {item.readTime}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Let's Talk Real Estate (Framed CTA) */}
      <section className="relative overflow-hidden bg-[#EEF4FA] px-6 py-28 md:px-12 md:py-36">
        <div className="pointer-events-none absolute inset-y-8 left-0 hidden w-44 overflow-hidden rounded-r-sm md:block lg:w-64">
          <Image
            src={TALK_LEFT_IMAGE}
            alt="New York facade"
            fill
            sizes="256px"
            className="object-cover"
          />
        </div>
        <div className="pointer-events-none absolute inset-y-8 right-0 hidden w-44 overflow-hidden rounded-l-sm md:block lg:w-64">
          <Image
            src={TALK_RIGHT_IMAGE}
            alt="New York architecture"
            fill
            sizes="256px"
            className="object-cover"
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
