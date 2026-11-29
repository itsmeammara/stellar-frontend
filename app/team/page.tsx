'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { Reveal } from '@/components/Reveal';
import { WaveBlock, WaveWords } from '@/components/WaveText';

const HERO_COLLAB_URL =
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85';

const HOSPITALITY_BANNER_URL =
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=85';

const TALK_LEFT_IMAGE =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85';

const TALK_RIGHT_IMAGE =
  'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=900&q=85';

interface TeamMember {
  name: string;
  role: string;
  imageUrl?: string;
}

const DEPARTMENTS: { title: string; members: TeamMember[] }[] = [
  {
    title: 'Accounting',
    members: [
      {
        name: 'Mercedes Bodon',
        role: 'Payroll Manager',
        imageUrl:
          'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=85',
      },
      {
        name: 'Daniel Hamer Jr.',
        role: 'Accounts Receivable Manager',
      },
      {
        name: 'Monica Jimenez',
        role: 'Accounts Payable Manager',
        imageUrl:
          'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=85',
      },
      {
        name: 'Rohan Lundy',
        role: 'Controller',
      },
      {
        name: 'Darlene Romero',
        role: 'Accounts Payable Manager',
      },
      {
        name: 'Sofia Vargas',
        role: 'Senior Accountant',
        imageUrl:
          'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=85',
      },
    ],
  },
  {
    title: 'Asset Management, Acquisitions, Investments',
    members: [
      {
        name: 'Emily Blythe',
        role: 'Analyst, Asset Management',
        imageUrl:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85',
      },
      {
        name: 'Zach Frank',
        role: 'Operations Analyst & Property Manager',
      },
      {
        name: 'Domenick Gioia',
        role: 'Vice President, Asset Management',
        imageUrl:
          'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=85',
      },
      {
        name: 'Doreen He',
        role: 'Operations Analyst & Property Manager',
        imageUrl:
          'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?auto=format&fit=crop&w=700&q=85',
      },
      {
        name: 'James Hotard III',
        role: 'Operations Analyst & Property Manager',
        imageUrl:
          'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=85',
      },
      {
        name: 'Kyle Leitner',
        role: 'Operations Analyst & Assistant Property Manager',
      },
      {
        name: 'Andrew McNulty',
        role: 'Senior Associate, Debt & Equity Capital Markets',
        imageUrl:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=85',
      },
      {
        name: 'Leal Saada',
        role: 'Operations Analyst & Property Manager',
      },
      {
        name: 'Ethan Shalam',
        role: 'Analyst, Asset Management',
        imageUrl:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85',
      },
      {
        name: 'Kevin Sweeney',
        role: 'Analyst, Investments',
      },
    ],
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

export default function TeamPage() {
  return (
    <div className="overflow-x-clip bg-white text-[#111111]">
      {/* 1. Deep Navy (#0B1B4D) Editorial Hero */}
      <section className="-mt-16 flex min-h-[85vh] flex-col justify-end bg-[#0B1B4D] px-6 pb-16 pt-36 text-white md:px-12 md:pb-24">
        <div className="mx-auto grid w-full max-w-7xl items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="font-sans text-5xl font-light leading-[1.03] tracking-tight text-white sm:text-7xl md:text-8xl">
              <motion.span
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Meet the{' '}
                <span className="font-serif italic font-light">people</span>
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
                behind Stellar
              </motion.span>
            </h1>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6 lg:pl-8">
            <ScrollZoom3DImage
              src={HERO_COLLAB_URL}
              alt="Stellar Management team collaborating in New York office"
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
              With a clear vision, our team leverages every advantage to drive
              success in New York&apos;s ever-evolving real estate landscape.
            </motion.p>
          </div>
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
            <WaveWords text="Success in" />
            <WaveWords
              text="real estate"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="is about more than just buildings. It's about" />
            <WaveWords
              text="people,"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="communities, and a" />
            <WaveWords
              text="long-term"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="vision." />
          </WaveBlock>
        </h2>
      </section>

      {/* 3. Our Team (Department Directory Grid) */}
      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-12 md:pb-32">
        <h2 className="mb-14 font-sans text-4xl font-light tracking-tight text-[#111111] sm:text-6xl">
          <WaveBlock>
            <WaveWords text="Our" />
            <WaveWords
              text="team"
              className="font-serif italic text-[#0B1B4D]"
            />
          </WaveBlock>
        </h2>

        <div className="space-y-16">
          {DEPARTMENTS.map((dept) => (
            <div
              key={dept.title}
              className="grid gap-8 border-t border-black/15 pt-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-3">
                <h3 className="font-serif text-2xl font-normal text-[#0B1B4D] sm:text-3xl">
                  {dept.title}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-5">
                {dept.members.map((member, index) => (
                  <motion.article
                    key={member.name}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{
                      duration: 0.55,
                      delay: (index % 5) * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-[#F5F5F5]">
                      {member.imageUrl ? (
                        <Image
                          src={member.imageUrl}
                          alt={member.name}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 18vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <span className="font-serif text-5xl font-light text-zinc-300 transition-colors duration-300 group-hover:text-[#0B1B4D]/40">
                            S
                          </span>
                        </div>
                      )}
                    </div>

                    <p className="mt-3 font-sans text-sm font-medium text-[#111111]">
                      {member.name}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-zinc-500">
                      {member.role}
                    </p>
                  </motion.article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. The People Who Make Every Welcome Feel Like Home */}
      <section className="border-t border-black/10 bg-white px-6 py-24 md:px-12">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-sans text-3xl font-light leading-[1.12] tracking-tight text-[#111111] sm:text-5xl">
              <WaveBlock>
                <WaveWords text="The" />
                <WaveWords
                  text="people"
                  className="font-serif italic text-[#0B1B4D]"
                />
                <WaveWords text="who make every" />
                <WaveWords
                  text="welcome"
                  className="font-serif italic text-[#0B1B4D]"
                />
                <WaveWords text="feel like home" />
              </WaveBlock>
            </h2>
          </div>

          <Reveal className="lg:col-span-7">
            <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
              We are so fortunate to have a fantastic team of supers, doormen,
              porters and maintenance staff. They are essential to our
              properties, ensuring security and hospitality. They manage daily
              activities, welcome residents and visitors, and address concerns
              with professionalism. Their presence fosters community and keeps
              our properties running smoothly – making them indispensable to our
              team.
            </p>
          </Reveal>
        </div>
      </section>

      <ScrollZoom3DImage
        src={HOSPITALITY_BANNER_URL}
        alt="Stellar building hospitality and operations team"
        sizes="100vw"
        className="h-[65vh] w-full border-y border-black/10 bg-zinc-100"
      />

      {/* 5. Latest News */}
      <section className="bg-white px-6 py-24 md:px-12 md:py-32">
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

      {/* 6. Want to Join Our Team? (Framed CTA) */}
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
              <WaveWords text="Want to join" />
              <WaveWords
                text="our"
                className="font-serif italic text-[#0B1B4D]"
              />
              <WaveWords text="team?" />
            </WaveBlock>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-zinc-600 sm:text-base">
            We&apos;re always looking for talents to join our team! Feel free to
            discover open positions.
          </p>

          <div className="mt-10">
            <Link
              href="/careers"
              className="inline-flex items-center gap-3 rounded-full bg-[#0B1B4D] px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#13296b]"
            >
              <span>View Open Positions</span>
              <span>→</span>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
