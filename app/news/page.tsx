'use client';

import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import { WaveBlock, WaveWords } from '@/components/WaveText';

type YearFilter = 'all' | '2026' | '2025' | '2024';

const YEAR_OPTIONS: { value: YearFilter; label: string }[] = [
  { value: 'all', label: 'All time' },
  { value: '2026', label: '2026' },
  { value: '2025', label: '2025' },
  { value: '2024', label: '2024' },
];

const TALK_LEFT_IMAGE =
  'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=85';

const TALK_RIGHT_IMAGE =
  'https://images.unsplash.com/photo-1555109307-f7d9da25c244?auto=format&fit=crop&w=900&q=85';

interface NewsArticle {
  id: number;
  publication: string;
  year: '2026' | '2025' | '2024';
  headline: string;
  summary: string;
  readTime: string;
  imageUrl: string;
}

const ARTICLES: NewsArticle[] = [
  {
    id: 1,
    publication: 'COMMERCIAL OBSERVER',
    year: '2026',
    headline:
      'Stellar Management Names Matthew Lembo, Ryan Jackson as Co-CEOs',
    summary:
      'Lembo and Jackson will start in their new roles immediately and succeed former CEO Laurence "Larry" Gluck, who founded the firm in 1985 and had led the company for almost 40 years.',
    readTime: '2 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 2,
    publication: 'NEWS 12 BROOKLYN',
    year: '2025',
    headline:
      'New agreement cements Park Slope building to be affordable for all tenants',
    summary:
      'The building on 341 10th St. in Park Slope will also undergo major renovations to improve quality of life for older residents.',
    readTime: '1 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1555109307-f7d9da25c244?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 3,
    publication: 'NEW YORK BUSINESS JOURNAL',
    year: '2025',
    headline:
      'Stellar Management completes Astoria Pointe - 53,748 s/f office building',
    summary:
      'Astoria Pointe is located just steps away from the 62-acre major development of "Innovation QNS," which is set to transform the neighborhood into a flourishing community with cultural fabric.',
    readTime: '3 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 4,
    publication: 'COMMERCIAL OBSERVER',
    year: '2024',
    headline:
      'International Workplace Group (IWG) has signed on as the anchor tenant at a brand-new office building in Astoria',
    summary:
      "The Switzerland-based coworking firm pre-leased 8,041 square feet at Astoria Pointe, Stellar Management's nine-story, 53,748-square-foot office and retail building being developed at 35-01 36th Avenue, according to the landlord.",
    readTime: '2 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 5,
    publication: 'BLOOMBERG',
    year: '2024',
    headline:
      'Stellar Management celebrates the completion of Astoria Pointe and announces first tenant in Astoria, Queens',
    summary:
      "Astoria Pointe is a 53,748-square-foot, Class A, mixed-use office building nestled at the intersection of 35th Street and 36th Avenue on the border of Long Island City and Astoria, Queens. The property boasts 15' floor-to-ceiling windows offering sweeping views of Manhattan's skyline.",
    readTime: '3 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 6,
    publication: 'THE REAL DEAL',
    year: '2024',
    headline:
      'One Soho Square Welcomes Flagship Creative & Retail Tenants in Hudson Square',
    summary:
      'Full-floor terraces and restored industrial architecture continue to attract leading design, media, and technology firms to Lower Manhattan.',
    readTime: '4 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 7,
    publication: 'WALL STREET JOURNAL',
    year: '2025',
    headline:
      'Long-Term Affordable Housing Stewardship Remains Central to NYC Growth',
    summary:
      'Marking four decades in New York, Stellar highlights its ongoing commitment to preserving accessible, high-quality residences across all five boroughs.',
    readTime: '3 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85',
  },
];

interface ScrollZoom3DImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}

function ScrollZoom3DImage({
  src,
  alt,
  sizes,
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
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </motion.div>
    </div>
  );
}

export default function NewsPage() {
  const [selectedYear, setSelectedYear] = useState<YearFilter>('all');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const filteredArticles = useMemo(() => {
    const base =
      selectedYear === 'all'
        ? ARTICLES
        : ARTICLES.filter((article) => article.year === selectedYear);

    return showAll ? base : base.slice(0, 5);
  }, [selectedYear, showAll]);

  const totalMatchingCount = useMemo(() => {
    if (selectedYear === 'all') return ARTICLES.length;
    return ARTICLES.filter((article) => article.year === selectedYear).length;
  }, [selectedYear]);

  const hasMore = filteredArticles.length < totalMatchingCount;
  const activeYearLabel =
    YEAR_OPTIONS.find((opt) => opt.value === selectedYear)?.label ?? 'All time';

  return (
    <div className="overflow-x-clip bg-white text-[#111111]">
      {/* 1. Centered Editorial Header */}
      <section className="mx-auto max-w-5xl px-6 pb-16 pt-36 text-center md:px-12">
        <h1 className="font-sans text-4xl font-light leading-[1.1] tracking-tight text-[#111111] sm:text-6xl md:text-7xl">
          <WaveBlock>
            <WaveWords text="Catch the" />
            <WaveWords
              text="latest"
              className="font-serif italic text-[#0B1B4D]"
            />
            <WaveWords text="company" />
            <br />
            <WaveWords text="news & insights" />
          </WaveBlock>
        </h1>
      </section>

      {/* 2. Filter Sub-Bar */}
      <section className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex items-center justify-between border-b border-black/15 pb-5">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#0B1B4D]">
            Our News &amp; Insights
          </p>

          <div className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              className="inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#111111] transition-colors hover:border-[#0B1B4D] hover:text-[#0B1B4D]"
            >
              <span>{activeYearLabel}</span>
              <span className="text-[10px]">⌄</span>
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-full z-20 mt-2 w-40 border border-black/10 bg-white py-1 shadow-xl"
                >
                  {YEAR_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setSelectedYear(opt.value);
                        setDropdownOpen(false);
                      }}
                      className={`block w-full px-4 py-2 text-left font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                        selectedYear === opt.value
                          ? 'bg-[#0B1B4D] text-white'
                          : 'text-[#111111] hover:bg-zinc-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 3. Horizontal Editorial News Rows */}
        <div>
          {filteredArticles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: (index % 3) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group grid items-stretch gap-8 border-b border-black/10 py-10 md:grid-cols-12 md:gap-12"
            >
              <div className="md:col-span-5">
                <ScrollZoom3DImage
                  src={article.imageUrl}
                  alt={article.headline}
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="aspect-[16/10] w-full rounded-sm bg-zinc-100"
                />
              </div>

              <div className="flex flex-col justify-between md:col-span-7">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                    {article.publication}
                  </p>
                  <h2 className="mt-3 font-serif text-2xl font-normal leading-snug text-[#111111] transition-colors group-hover:text-[#0B1B4D] sm:text-3xl">
                    {article.headline}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                    {article.readTime}
                  </span>
                  <span className="font-mono text-base text-[#0B1B4D] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* 4. Bottom Action Bar */}
        <div className="relative flex flex-col items-center justify-between gap-6 py-16 sm:flex-row">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#0B1B4D] transition-opacity hover:opacity-75"
          >
            <span>Press inquiries</span>
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              ↗
            </span>
          </Link>

          {hasMore && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="rounded-full border border-[#0B1B4D]/35 px-8 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#0B1B4D] transition-colors hover:bg-[#0B1B4D] hover:text-white sm:absolute sm:left-1/2 sm:-translate-x-1/2"
            >
              Load more
            </button>
          )}
        </div>
      </section>

      {/* 5. Let's Talk Real Estate (Framed CTA) */}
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
