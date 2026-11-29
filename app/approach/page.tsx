'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { Reveal } from '@/components/Reveal';
import { ScrollHorizontalGallery } from '@/components/ScrollHorizontalGallery';
import { WaveBlock, WaveWords } from '@/components/WaveText';

const HERO_ARCH_URL =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85';

const WATERFRONT_BANNER_URL =
  'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=2000&q=85';

const TALK_LEFT_IMAGE =
  'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=85';

const TALK_RIGHT_IMAGE =
  'https://images.unsplash.com/photo-1555109307-f7d9da25c244?auto=format&fit=crop&w=900&q=85';

const BUSINESS_PILLARS = [
  {
    title: 'Vertical integration',
    description:
      'We manage the entire real estate lifecycle, from acquisition and development to leasing and property management, ensuring efficiency and consistency.',
    imageUrl:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85',
    alt: 'NYC real estate team collaboration',
  },
  {
    title: 'Long-term ownership',
    description:
      'With an average hold period of 16 years, we reinvest in our properties and neighborhoods for sustained growth.',
    imageUrl:
      'https://images.unsplash.com/photo-1555109307-f7d9da25c244?auto=format&fit=crop&w=1400&q=85',
    alt: 'Classic NYC red-brick apartment building',
  },
  {
    title: 'Data-driven decision making',
    description:
      'We leverage real-time market intelligence and deep local expertise to make informed investment and management choices.',
    imageUrl:
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1400&q=85',
    alt: 'Real estate analyst workspace with monitors',
  },
  {
    title: 'Sustainability & innovation',
    description:
      "Our buildings incorporate energy-efficient upgrades, smart technology, and forward-thinking design to reduce environmental impact and enhance our tenants' experience.",
    imageUrl:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=85',
    alt: 'Green tree-lined NYC building facade',
  },
];

const VISION_STRIP = [
  {
    src: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=85',
    alt: 'Aerial NYC brick towers',
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85',
    alt: 'Lively New York street cafe',
  },
  {
    src: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1000&q=85',
    alt: 'Classic NYC building facade',
  },
  {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85',
    alt: 'New York rooftop terrace',
  },
  {
    src: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1000&q=85',
    alt: 'Manhattan architectural avenue',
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

export default function ApproachPage() {
  return (
    <div className="overflow-x-clip bg-white text-[#111111]">
      {/* 1. Full-Bleed Architectural Hero */}
      <section className="relative -mt-16 flex min-h-[85vh] flex-col justify-end overflow-hidden bg-[#0B1B4D] px-6 pb-14 pt-36 text-white md:px-12 md:pb-20">
        <div className="absolute inset-0">
          <ScrollZoom3DImage
            src={HERO_ARCH_URL}
            alt="New York City architectural tower"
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
              A Fully Integrated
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
              <span className="font-serif italic font-light">approach</span> to
              Real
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
              Estate Excellence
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
            At Stellar, we take a holistic approach to real estate, overseeing
            every aspect of investment, development, and property management
            in-house.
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
            <WaveWords text="Stellar is committed to a lasting" />
            <WaveWords
              text="impact"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="by creating" />
            <WaveWords
              text="thriving"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="communities and future-proof" />
            <WaveWords
              text="properties."
              className="font-serif italic text-[#0B1B4D]"
            />
          </WaveBlock>
        </h2>

        <Reveal delay={0.12}>
          <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            Our fully integrated structure lets us act decisively, uphold the
            highest standards, and deliver long-term value across every property
            we touch.
          </p>
        </Reveal>
      </section>

      {/* 3. Full-Width NYC Waterfront Skyline Banner */}
      <ScrollZoom3DImage
        src={WATERFRONT_BANNER_URL}
        alt="Sunny New York City waterfront skyline"
        sizes="100vw"
        className="h-[65vh] w-full border-y border-black/10 bg-zinc-100"
      />

      {/* 4. Our Business Approach */}
      <section className="bg-white px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-sans text-4xl font-light tracking-tight text-[#111111] sm:text-6xl">
            <WaveBlock>
              <WaveWords text="Our business" />
              <WaveWords
                text="approach"
                className="font-serif italic text-[#0B1B4D]"
              />
            </WaveBlock>
          </h2>

          <div className="mt-16 border-t border-black/15">
            {BUSINESS_PILLARS.map((pillar, index) => (
              <motion.div
                key={pillar.title}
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
                    {pillar.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-600 sm:text-lg">
                    {pillar.description}
                  </p>
                </div>

                <ScrollZoom3DImage
                  src={pillar.imageUrl}
                  alt={pillar.alt}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="aspect-[16/10] w-full rounded-sm bg-zinc-100 md:col-span-6"
                  imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR VISION + Horizontal Staggered Photo Strip */}
      <section className="border-t border-black/10 bg-white px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.28em] text-[#0B1B4D]">
              OUR VISION
            </p>
          </Reveal>

          <h2 className="font-sans text-4xl font-light leading-[1.15] tracking-tight text-[#111111] sm:text-6xl">
            <WaveBlock>
              <WaveWords text="Build for today, design for the" />
              <WaveWords
                text="future"
                className="font-serif italic text-[#0B1B4D]"
              />
            </WaveBlock>
          </h2>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              Our success is built on strategic execution, adaptability, and a
              deep respect for the communities we serve. By combining
              experience, technology, and long-term vision, Stellar continues to
              redefine what it means to invest, develop, and manage real estate.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-16 max-w-7xl">
          <ScrollHorizontalGallery items={VISION_STRIP} />
        </div>
      </section>

      {/* 6. Let's Talk Real Estate (Framed CTA) */}
      <section className="relative overflow-hidden bg-[#EEF4FA] px-6 py-28 md:px-12 md:py-36">
        <div className="pointer-events-none absolute inset-y-8 left-0 hidden w-44 overflow-hidden rounded-r-sm md:block lg:w-64">
          <ScrollZoom3DImage
            src={TALK_LEFT_IMAGE}
            alt="Warm New York building facade"
            sizes="256px"
            className="h-full w-full"
          />
        </div>
        <div className="pointer-events-none absolute inset-y-8 right-0 hidden w-44 overflow-hidden rounded-l-sm md:block lg:w-64">
          <ScrollZoom3DImage
            src={TALK_RIGHT_IMAGE}
            alt="New York brick facade"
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
