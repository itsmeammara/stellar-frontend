'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { Reveal } from '@/components/Reveal';
import { WaveBlock, WaveWords } from '@/components/WaveText';

const HERO_COLLAB_URL =
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=85';

const MEETING_BANNER_URL =
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=85';

const EMPLOYEE_PORTRAIT_URL =
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1400&q=85';

const TALK_LEFT_IMAGE =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85';

const TALK_RIGHT_IMAGE =
  'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=900&q=85';

const CAREER_BENEFITS = [
  {
    number: '01',
    text: 'Hands-on experience in NYC real estate',
  },
  {
    number: '02',
    text: 'Opportunities for career advancement',
  },
  {
    number: '03',
    text: 'Inclusive, diverse & collaborative work environment',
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

export default function CareersPage() {
  return (
    <div className="overflow-x-clip bg-white text-[#111111]">
      {/* 1. Deep Navy (#0B1B4D) Editorial Hero */}
      <section className="-mt-16 flex min-h-[85vh] flex-col justify-end bg-[#0B1B4D] px-6 pb-16 pt-36 text-white md:px-12 md:pb-24">
        <div className="mx-auto grid w-full max-w-7xl items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="font-sans text-4xl font-light leading-[1.04] tracking-tight text-white sm:text-6xl md:text-7xl">
              <motion.span
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Join a{' '}
                <span className="font-serif italic font-light">team</span> that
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
                Shapes New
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
                York Real Estate
              </motion.span>
            </h1>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6 lg:pl-8">
            <ScrollZoom3DImage
              src={HERO_COLLAB_URL}
              alt="Stellar Management team collaborating in New York"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[16/10] w-full rounded-sm bg-[#13296b]"
            />

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="max-w-lg text-sm leading-relaxed text-white/85 sm:text-base"
            >
              We believe in fostering talent, growth &amp; collaboration. Our
              team members gain exposure to all facets of real estate, from
              investment strategy to operations.
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. CAREERS AT STELLAR Centered Statement */}
      <section className="mx-auto max-w-5xl bg-white px-6 py-24 text-center md:px-12 md:py-32">
        <Reveal>
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.28em] text-[#0B1B4D]">
            CAREERS AT STELLAR
          </p>
        </Reveal>

        <h2 className="font-sans text-3xl font-light leading-[1.22] tracking-tight text-[#111111] sm:text-5xl md:text-6xl">
          <WaveBlock>
            <WaveWords text="At Stellar, we prioritize" />
            <WaveWords
              text="career development"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="& mentorship, with many senior" />
            <WaveWords
              text="leaders"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="having risen through the ranks." />
          </WaveBlock>
        </h2>
      </section>

      {/* 3. Grow Your Real Estate Career With Stellar */}
      <section className="border-t border-black/10 bg-white px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-sans text-4xl font-light leading-[1.1] tracking-tight text-[#111111] sm:text-5xl">
              <WaveBlock>
                <WaveWords text="Grow your real estate" />
                <WaveWords
                  text="career"
                  className="font-serif italic text-[#0B1B4D]"
                />
                <WaveWords text="with Stellar" />
              </WaveBlock>
            </h2>
          </div>

          <div className="lg:col-span-7">
            {CAREER_BENEFITS.map((item, index) => (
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

      {/* 4. Full-Width Team Meeting Banner */}
      <ScrollZoom3DImage
        src={MEETING_BANNER_URL}
        alt="Modern conference room team collaboration at Stellar"
        sizes="100vw"
        className="h-[65vh] w-full border-y border-black/10 bg-zinc-100"
      />

      {/* 5. Employee Quote (50/50 Split) */}
      <section className="grid border-b border-black/10 bg-white lg:grid-cols-2">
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
            &ldquo;Working at Stellar means being at the center of New York City
            real estate — fast-paced, dynamic, and always evolving. It&apos;s
            rewarding to be part of a team that shapes the communities we live
            in.&rdquo;
          </motion.blockquote>
        </div>

        <ScrollZoom3DImage
          src={EMPLOYEE_PORTRAIT_URL}
          alt="Smiling Stellar Management team member in dark blazer"
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="min-h-[460px] bg-zinc-100 lg:min-h-[600px]"
        />
      </section>

      {/* 6. Want to Join Our Team? (Framed Sky-Tint CTA) */}
      <section className="relative overflow-hidden bg-[#EEF4FA] px-6 py-28 md:px-12 md:py-36">
        <div className="pointer-events-none absolute bottom-0 left-0 hidden h-72 w-48 overflow-hidden rounded-tr-sm md:block lg:w-64">
          <ScrollZoom3DImage
            src={TALK_LEFT_IMAGE}
            alt="Angled modern NYC glass skyscraper"
            sizes="256px"
            className="h-full w-full"
          />
        </div>
        <div className="pointer-events-none absolute bottom-0 right-0 hidden h-72 w-48 overflow-hidden rounded-tl-sm md:block lg:w-64">
          <ScrollZoom3DImage
            src={TALK_RIGHT_IMAGE}
            alt="NYC glass building facade"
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
              <WaveWords text="Want to join" />
              <WaveWords
                text="our"
                className="font-serif italic text-[#0B1B4D]"
              />
              <WaveWords text="team?" />
            </WaveBlock>
          </h2>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#0B1B4D] px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#13296b]"
            >
              <span>Contact our team</span>
              <span>→</span>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
