'use client';

import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { Reveal } from '@/components/Reveal';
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

type PopoverKey = 'neighborhoods' | 'bedrooms' | 'price' | null;

const NEIGHBORHOOD_OPTIONS = [
  'All',
  'Manhattan',
  'Upper Manhattan',
  'Upper East Side',
  'Upper West Side',
  'Midtown Manhattan',
  'Lower Manhattan',
  'Bronx',
  'Brooklyn',
  'Queens',
  'Westchester',
] as const;

const BEDROOM_OPTIONS = [
  'All',
  'Studio',
  '1 bedroom',
  '2 bedrooms',
  '3 bedrooms',
  '4 bedrooms',
  '5 bedrooms',
] as const;

const BEDROOM_VALUE_MAP: Record<string, number> = {
  Studio: 0,
  '1 bedroom': 1,
  '2 bedrooms': 2,
  '3 bedrooms': 3,
  '4 bedrooms': 4,
  '5 bedrooms': 5,
};

interface FeaturedProperty {
  slug: string;
  title: string;
  locationLabel: string;
  bedsLabel: string;
  availableLabel: string;
  priceLabel: string;
  neighborhoods: string[];
  beds: number[];
  minPrice: number;
  maxPrice: number;
  badge?: string;
  image: string;
}

const FEATURED_PROPERTIES: FeaturedProperty[] = [
  {
    slug: '1795-riverside-drive',
    title: '1795 Riverside Drive',
    locationLabel: 'Manhattan',
    bedsLabel: '2-4 beds',
    availableLabel: '3 available',
    priceLabel: '$3,239+',
    neighborhoods: ['Manhattan', 'Upper Manhattan'],
    beds: [2, 3, 4],
    minPrice: 3239,
    maxPrice: 5400,
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=85',
  },
  {
    slug: 'ip-collection',
    title: 'IP Collection',
    locationLabel: 'Manhattan',
    bedsLabel: '1 bed',
    availableLabel: '1 available',
    priceLabel: '$6,095',
    neighborhoods: ['Manhattan', 'Lower Manhattan'],
    beds: [1],
    minPrice: 6095,
    maxPrice: 6095,
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
  },
  {
    slug: 'embassy-house',
    title: 'Embassy House',
    locationLabel: 'Manhattan',
    bedsLabel: 'Studio-2 beds',
    availableLabel: '2 available',
    priceLabel: '$3,800+',
    neighborhoods: ['Manhattan', 'Midtown Manhattan', 'Upper East Side'],
    beds: [0, 1, 2],
    minPrice: 3800,
    maxPrice: 6400,
    image:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1400&q=85',
  },
  {
    slug: 'windermere-west-end',
    title: 'Windermere West End',
    locationLabel: 'Upper West Side',
    bedsLabel: '3 beds',
    availableLabel: '1 available',
    priceLabel: '$10,995',
    neighborhoods: ['Manhattan', 'Upper West Side'],
    beds: [3],
    minPrice: 10995,
    maxPrice: 10995,
    badge: 'Special offer',
    image:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1400&q=85',
  },
];

const HISTOGRAM_HEIGHTS = [18, 32, 46, 72, 92, 84, 65, 50, 38, 28, 22, 16];

const BOROUGHS = [
  {
    name: 'Manhattan',
    primaryImage:
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1100&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Brooklyn',
    primaryImage:
      'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1100&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Queens',
    primaryImage:
      'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1100&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Bronx',
    primaryImage:
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1100&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Westchester',
    primaryImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85',
  },
];

const MAKE_YOUR_HOME_ROWS = [
  'Well maintained apartments',
  '40+ years of experience',
  'Easy leasing process',
];

const RENT_STEPS = [
  { number: '01', title: 'Contact' },
  { number: '02', title: 'Book a tour' },
  { number: '03', title: 'Apply' },
  { number: '04', title: 'Sign lease' },
  { number: '05', title: 'Move in' },
];

function StepIcon({ step }: { step: string }) {
  switch (step) {
    case '01':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case '02':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );
    case '03':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6M9 15l2 2 4-4" />
        </svg>
      );
    case '04':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
          <path d="M12 20h9M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
          <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
        </svg>
      );
  }
}

export default function PropertiesPage() {
  const filterBarRef = useRef<HTMLDivElement>(null);
  const searchSectionRef = useRef<HTMLElement>(null);
  const featuredSectionRef = useRef<HTMLElement>(null);

  const [openPopover, setOpenPopover] = useState<PopoverKey>(null);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('All');
  const [selectedBedroom, setSelectedBedroom] = useState<string>('All');
  const [minPrice, setMinPrice] = useState<number>(1000);
  const [maxPrice, setMaxPrice] = useState<number>(30000);
  const [hoveredBorough, setHoveredBorough] = useState<string>('Manhattan');
  const [propertiesList, setPropertiesList] =
    useState<FeaturedProperty[]>(FEATURED_PROPERTIES);

  useEffect(() => {
    const controller = new AbortController();
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

    fetch(`${apiBase}/properties`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          rows: Array<{
            slug: string;
            title: string;
            neighborhood: string;
            priceLabel: string;
            bedsLabel: string;
            availableCount: number;
            specialOffer?: string | null;
            heroImage: string;
            units?: Array<{ beds: number; price: number }>;
          }> | null,
        ) => {
          if (!Array.isArray(rows) || rows.length === 0) return;
          const bySlug = new Map(rows.map((r) => [r.slug, r]));
          setPropertiesList(
            FEATURED_PROPERTIES.map((fallback) => {
              const live = bySlug.get(fallback.slug);
              if (!live) return fallback;
              const unitPrices = (live.units ?? []).map((u) => u.price);
              const unitBeds = Array.from(
                new Set((live.units ?? []).map((u) => u.beds)),
              );
              return {
                ...fallback,
                title: live.title || fallback.title,
                priceLabel: live.priceLabel || fallback.priceLabel,
                bedsLabel: live.bedsLabel || fallback.bedsLabel,
                availableLabel: `${live.availableCount} available`,
                beds: unitBeds.length > 0 ? unitBeds : fallback.beds,
                minPrice:
                  unitPrices.length > 0
                    ? Math.min(...unitPrices)
                    : fallback.minPrice,
                maxPrice:
                  unitPrices.length > 0
                    ? Math.max(...unitPrices)
                    : fallback.maxPrice,
                image: live.heroImage || fallback.image,
                badge:
                  fallback.badge ??
                  (live.specialOffer ? 'Special offer' : undefined),
              };
            }),
          );
        },
      )
      .catch(() => {
        // Keep static fallback when backend is offline
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterBarRef.current && !filterBarRef.current.contains(event.target as Node)) {
        setOpenPopover(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPopover(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filteredProperties = useMemo(() => {
    return propertiesList.filter((property) => {
      const matchesNeighborhood =
        selectedNeighborhood === 'All' ||
        property.neighborhoods.includes(selectedNeighborhood);

      const matchesBedroom =
        selectedBedroom === 'All' ||
        property.beds.includes(BEDROOM_VALUE_MAP[selectedBedroom] ?? -1);

      const safeMin = Math.min(minPrice, maxPrice);
      const safeMax = Math.max(minPrice, maxPrice);
      const matchesPrice = property.maxPrice >= safeMin && property.minPrice <= safeMax;

      return matchesNeighborhood && matchesBedroom && matchesPrice;
    });
  }, [propertiesList, selectedNeighborhood, selectedBedroom, minPrice, maxPrice]);

  const activeBorough =
    BOROUGHS.find((b) => b.name === hoveredBorough) ?? BOROUGHS[0];

  const handleSearchClick = () => {
    setOpenPopover(null);
    featuredSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetFilters = () => {
    setSelectedNeighborhood('All');
    setSelectedBedroom('All');
    setMinPrice(1000);
    setMaxPrice(30000);
    setOpenPopover(null);
  };

  const scrollToTopSearch = () => {
    searchSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="bg-white text-[#0B1B4D]">
      {/* 1. Full-Bleed Lifestyle Hero + Interactive Filter Bar */}
      <section
        ref={searchSectionRef}
        className="relative min-h-[85vh] w-full bg-[#0B1B4D]"
      >
        <div className="absolute inset-0">
          <ScrollZoom3DImage
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1900&q=85"
            alt="Couple relaxing together on a warm living room sofa"
            priority
            className="h-full w-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061133]/85 via-[#0B1B4D]/45 to-[#0B1B4D]/25"
        />

        <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-[1440px] flex-col justify-end px-6 pb-12 pt-32 md:px-14 md:pb-16">
          <div className="mb-10 max-w-3xl">
            <h1 className="text-5xl font-medium leading-[1.02] tracking-tight text-white sm:text-6xl md:text-7xl">
              <WaveWords text="Find your next" className="block" />
              <span className="mt-1 block">
                <span className="font-serif font-light italic">home</span>{' '}
                <WaveWords text="with us" className="inline-block" />
              </span>
            </h1>
          </div>

          {/* Crisp White Search Bar */}
          <div ref={filterBarRef} className="relative w-full">
            <div className="grid grid-cols-1 divide-y divide-[#0B1B4D]/10 rounded-sm bg-white shadow-2xl md:grid-cols-12 md:divide-x md:divide-y-0">
              {/* Neighborhoods Trigger */}
              <button
                type="button"
                onClick={() =>
                  setOpenPopover((prev) =>
                    prev === 'neighborhoods' ? null : 'neighborhoods',
                  )
                }
                aria-expanded={openPopover === 'neighborhoods'}
                className="flex flex-col items-start justify-center px-6 py-4 text-left transition-colors hover:bg-[#F7F9FC] md:col-span-4"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B1B4D]/55">
                  Neighborhoods
                </span>
                <span className="mt-1 flex w-full items-center justify-between text-sm font-medium text-[#0B1B4D]">
                  <span>{selectedNeighborhood}</span>
                  <span className="text-xs text-[#0B1B4D]/50">▾</span>
                </span>
              </button>

              {/* Bedrooms Trigger */}
              <button
                type="button"
                onClick={() =>
                  setOpenPopover((prev) => (prev === 'bedrooms' ? null : 'bedrooms'))
                }
                aria-expanded={openPopover === 'bedrooms'}
                className="flex flex-col items-start justify-center px-6 py-4 text-left transition-colors hover:bg-[#F7F9FC] md:col-span-3"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B1B4D]/55">
                  Bedrooms
                </span>
                <span className="mt-1 flex w-full items-center justify-between text-sm font-medium text-[#0B1B4D]">
                  <span>{selectedBedroom}</span>
                  <span className="text-xs text-[#0B1B4D]/50">▾</span>
                </span>
              </button>

              {/* Price Range Trigger */}
              <button
                type="button"
                onClick={() =>
                  setOpenPopover((prev) => (prev === 'price' ? null : 'price'))
                }
                aria-expanded={openPopover === 'price'}
                className="flex flex-col items-start justify-center px-6 py-4 text-left transition-colors hover:bg-[#F7F9FC] md:col-span-3"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B1B4D]/55">
                  Price Range
                </span>
                <span className="mt-1 flex w-full items-center justify-between text-sm font-medium text-[#0B1B4D]">
                  <span>
                    ${minPrice.toLocaleString()} – ${maxPrice.toLocaleString()}
                  </span>
                  <span className="text-xs text-[#0B1B4D]/50">▾</span>
                </span>
              </button>

              {/* Search CTA */}
              <div className="flex items-center p-2 md:col-span-2">
                <button
                  type="button"
                  onClick={handleSearchClick}
                  className="h-full min-h-[48px] w-full rounded-sm bg-[#0B1B4D] px-6 py-3 text-sm font-medium tracking-wide text-white transition-colors hover:bg-[#142D7A]"
                >
                  Search
                </button>
              </div>
            </div>

            {/* Interactive Popovers */}
            <AnimatePresence>
              {openPopover === 'neighborhoods' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 right-0 top-full z-30 mt-3 rounded-sm border border-[#0B1B4D]/10 bg-white p-6 shadow-2xl md:max-w-2xl"
                >
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B1B4D]/60">
                    Select Neighborhood
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {NEIGHBORHOOD_OPTIONS.map((option) => {
                      const active = selectedNeighborhood === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setSelectedNeighborhood(option);
                            setOpenPopover(null);
                          }}
                          className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#0B1B4D] bg-[#0B1B4D] text-white'
                              : 'border-[#0B1B4D]/20 bg-white text-[#0B1B4D] hover:border-[#0B1B4D]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {openPopover === 'bedrooms' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 right-0 top-full z-30 mt-3 rounded-sm border border-[#0B1B4D]/10 bg-white p-6 shadow-2xl md:left-1/4 md:max-w-xl"
                >
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B1B4D]/60">
                    Select Bedrooms
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {BEDROOM_OPTIONS.map((option) => {
                      const active = selectedBedroom === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setSelectedBedroom(option);
                            setOpenPopover(null);
                          }}
                          className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#0B1B4D] bg-[#0B1B4D] text-white'
                              : 'border-[#0B1B4D]/20 bg-white text-[#0B1B4D] hover:border-[#0B1B4D]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {openPopover === 'price' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full z-30 mt-3 w-full rounded-sm border border-[#0B1B4D]/10 bg-white p-6 shadow-2xl md:max-w-md"
                >
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B1B4D]/60">
                    Monthly Price Range
                  </p>

                  {/* Navy Histogram Bar Graphic */}
                  <div
                    aria-hidden="true"
                    className="mb-5 flex h-16 items-end gap-1.5 rounded-sm bg-[#F7F9FC] px-3 pt-3"
                  >
                    {HISTOGRAM_HEIGHTS.map((height, idx) => (
                      <div
                        key={idx}
                        style={{ height: `${height}%` }}
                        className="flex-1 rounded-t-xs bg-[#0B1B4D]/85"
                      />
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1.5 text-xs font-medium text-[#0B1B4D]/70">
                      <span>Min ($)</span>
                      <input
                        type="number"
                        min={1000}
                        max={30000}
                        step={100}
                        value={minPrice}
                        onChange={(e) => setMinPrice(Number(e.target.value) || 1000)}
                        className="rounded-sm border border-[#0B1B4D]/20 px-3 py-2 text-sm font-medium text-[#0B1B4D] focus:border-[#0B1B4D] focus:outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5 text-xs font-medium text-[#0B1B4D]/70">
                      <span>Max ($)</span>
                      <input
                        type="number"
                        min={1000}
                        max={30000}
                        step={100}
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(Number(e.target.value) || 30000)}
                        className="rounded-sm border border-[#0B1B4D]/20 px-3 py-2 text-sm font-medium text-[#0B1B4D] focus:border-[#0B1B4D] focus:outline-none"
                      />
                    </label>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 2. Featured Properties (2-Column Grid — Live Filtered) */}
      <section
        id="featured-properties"
        ref={featuredSectionRef}
        className="bg-white px-6 py-24 md:px-14 md:py-32"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <WaveBlock>
                <h2 className="text-4xl font-medium tracking-tight text-[#0B1B4D] sm:text-5xl">
                  <span className="font-serif font-light italic">Featured</span> properties
                </h2>
              </WaveBlock>
            </div>
            {(selectedNeighborhood !== 'All' ||
              selectedBedroom !== 'All' ||
              minPrice !== 1000 ||
              maxPrice !== 30000) && (
              <button
                type="button"
                onClick={resetFilters}
                className="self-start text-xs font-semibold uppercase tracking-[0.18em] text-[#0B1B4D]/70 underline underline-offset-4 transition-colors hover:text-[#0B1B4D] md:self-auto"
              >
                Reset filters ({filteredProperties.length} shown)
              </button>
            )}
          </div>

          {filteredProperties.length === 0 ? (
            <div className="rounded-sm border border-[#0B1B4D]/15 bg-[#F7F9FC] p-12 text-center">
              <p className="text-lg font-medium text-[#0B1B4D]">
                No featured properties match your current filter selection.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-full bg-[#0B1B4D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#142D7A]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
              {filteredProperties.map((property, index) => (
                <motion.article
                  key={property.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: index * 0.06 }}
                >
                  <Link
                    href={`/properties/${property.slug}`}
                    className="group block cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#E8ECF4]">
                      <Image
                        src={property.image}
                        alt={property.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      {property.badge && (
                        <span className="absolute left-4 top-4 rounded-full bg-[#0B1B4D] px-3.5 py-1.5 text-xs font-medium tracking-wide text-white shadow-md">
                          {property.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <h3 className="text-2xl font-medium tracking-tight text-[#0B1B4D]">
                        {property.title}
                      </h3>
                      <span className="text-sm font-medium text-[#0B1B4D]">
                        {property.priceLabel}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#0B1B4D]/70">
                      {property.locationLabel} • {property.bedsLabel} • {property.availableLabel}
                    </p>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Featured Apartments */}
      <section className="bg-white px-6 pb-24 md:px-14 md:pb-32">
        <div className="mx-auto max-w-[1440px] border-t border-[#0B1B4D]/15 pt-20">
          <div className="mb-12">
            <WaveBlock>
              <h2 className="text-4xl font-medium tracking-tight text-[#0B1B4D] sm:text-5xl">
                <span className="font-serif font-light italic">Featured</span> apartments
              </h2>
            </WaveBlock>
          </div>

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="max-w-2xl"
          >
            <Link
              href="/properties/windermere-west-end?unit=09NR"
              className="group block cursor-pointer"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#E8ECF4]">
                <Image
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
                  alt="Windermere West End apartment interior"
                  fill
                  sizes="(max-width: 768px) 100vw, 680px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#0B1B4D] px-3.5 py-1.5 text-xs font-medium tracking-wide text-white shadow-md">
                  3D tour
                </span>
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="text-2xl font-medium tracking-tight text-[#0B1B4D]">
                  Windermere West End
                </h3>
                <span className="text-sm font-medium text-[#0B1B4D]">$10,995</span>
              </div>
              <p className="mt-1.5 text-sm text-[#0B1B4D]/70">
                Upper West Side • 3 beds • 3 baths • $10,995
              </p>
            </Link>
          </motion.article>
        </div>
      </section>

      {/* 4. Explore by Neighborhood */}
      <section
        id="neighborhoods"
        className="scroll-mt-20 bg-[#F7F9FC] px-6 py-24 md:px-14 md:py-32"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <WaveBlock>
              <h2 className="text-4xl font-medium leading-[1.1] tracking-tight text-[#0B1B4D] sm:text-5xl">
                Explore by
                <span className="block font-serif font-light italic">neighborhood</span>
              </h2>
            </WaveBlock>

            <div className="mt-10 border-t border-[#0B1B4D]/15">
              {BOROUGHS.map((borough) => {
                const isActive = hoveredBorough === borough.name;
                return (
                  <button
                    key={borough.name}
                    type="button"
                    onMouseEnter={() => setHoveredBorough(borough.name)}
                    onFocus={() => setHoveredBorough(borough.name)}
                    onClick={() => {
                      setSelectedNeighborhood(borough.name);
                      featuredSectionRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      });
                    }}
                    className={`group flex w-full items-center justify-between border-b border-[#0B1B4D]/15 py-4 text-left text-2xl font-medium transition-colors ${
                      isActive ? 'text-[#0B1B4D]' : 'text-[#0B1B4D]/75 hover:text-[#0B1B4D]'
                    }`}
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      {borough.name}
                    </span>
                    <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            <Reveal delay={0.1}>
              <p className="mt-8 max-w-md text-base leading-relaxed text-[#0B1B4D]/70">
                With properties across town and across the river, you can find your home with us.
              </p>
            </Reveal>

            <div className="mt-8">
              <Link
                href="/neighborhoods"
                className="inline-block rounded-full border border-[#0B1B4D] px-7 py-3.5 text-sm font-medium text-[#0B1B4D] transition-colors hover:bg-[#0B1B4D] hover:text-white"
              >
                View all neighborhoods
              </Link>
            </div>
          </div>

          {/* Overlapping Dual NYC Neighborhood Photos */}
          <div className="relative h-[420px] sm:h-[520px] lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBorough.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="relative h-full w-full"
              >
                <div className="absolute right-0 top-0 h-[78%] w-[74%] overflow-hidden rounded-sm shadow-xl">
                  <Image
                    src={activeBorough.primaryImage}
                    alt={`${activeBorough.name} streetscape`}
                    fill
                    sizes="(max-width: 1024px) 80vw, 520px"
                    className="object-cover"
                  />
                </div>
                <div className="absolute bottom-0 left-0 h-[56%] w-[52%] overflow-hidden rounded-sm border-4 border-[#F7F9FC] shadow-2xl">
                  <Image
                    src={activeBorough.secondaryImage}
                    alt={`${activeBorough.name} architecture`}
                    fill
                    sizes="(max-width: 1024px) 55vw, 360px"
                    className="object-cover"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. Make Your Home Here + Full-Width Living Room Banner */}
      <section className="bg-white pt-24 md:pt-32">
        <div className="mx-auto max-w-[1440px] px-6 pb-16 md:px-14 md:pb-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <WaveBlock>
                <h2 className="text-4xl font-medium leading-[1.1] tracking-tight text-[#0B1B4D] sm:text-5xl">
                  Make your
                  <span className="block">
                    <span className="font-serif font-light italic">home</span> here
                  </span>
                </h2>
              </WaveBlock>
            </div>

            <div className="border-t border-[#0B1B4D]/15 lg:col-span-7">
              {MAKE_YOUR_HOME_ROWS.map((row, idx) => (
                <motion.div
                  key={row}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="flex items-center justify-between border-b border-[#0B1B4D]/15 py-6"
                >
                  <span className="text-xl font-medium text-[#0B1B4D] sm:text-2xl">{row}</span>
                  <span className="font-mono text-xs text-[#0B1B4D]/45">
                    0{idx + 1}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <ScrollZoom3DImage
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1900&q=85"
          alt="Sunlit modern NYC apartment living room with warm tan leather sofa and large windows"
          className="h-[65vh] w-full"
        />
      </section>

      {/* 6. How to Rent With Stellar */}
      <section
        id="how-to-rent"
        className="scroll-mt-20 bg-white px-6 py-24 md:px-14 md:py-32"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <WaveBlock>
              <h2 className="text-4xl font-medium leading-[1.1] tracking-tight text-[#0B1B4D] sm:text-5xl">
                <span className="font-serif font-light italic">How to</span> rent
                <span className="block">with Stellar</span>
              </h2>
            </WaveBlock>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {RENT_STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="flex min-h-[220px] flex-col justify-between rounded-sm bg-[#F7F7F7] p-7 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between text-[#0B1B4D]">
                  <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#0B1B4D]/55">
                    {step.number}
                  </span>
                  <StepIcon step={step.number} />
                </div>
                <h3 className="text-xl font-medium tracking-tight text-[#0B1B4D]">
                  {step.title}
                </h3>
              </motion.div>
            ))}

            {/* 6th Grid Cell: Warm Lifestyle Photo of a Smiling Resident */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative min-h-[220px] overflow-hidden rounded-sm bg-[#E8ECF4]"
            >
              <Image
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85"
                alt="Smiling resident in sunlit apartment"
                fill
                sizes="(max-width: 1024px) 50vw, 280px"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. Find Your Space (Sunlit CTA) */}
      <section className="relative overflow-hidden px-6 py-28 md:px-14 md:py-36">
        <Image
          src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1800&q=85"
          alt="Bright sunlit apartment interior"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-white/80 backdrop-blur-[2px]"
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <WaveBlock>
            <h2 className="text-4xl font-medium leading-[1.1] tracking-tight text-[#0B1B4D] sm:text-5xl md:text-6xl">
              <span className="font-serif font-light italic">Find</span> your{' '}
              <span className="block">space</span>
            </h2>
          </WaveBlock>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#0B1B4D]/80 md:text-lg">
              Your next home is waiting. Explore available apartments across the city and beyond.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10">
              <button
                type="button"
                onClick={scrollToTopSearch}
                className="inline-flex items-center gap-3 rounded-full bg-[#0B1B4D] px-8 py-4 text-sm font-medium tracking-wide text-white transition-colors hover:bg-[#142D7A]"
              >
                <span>Start searching</span>
                <span aria-hidden="true">↑</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bottom Contact Link */}
      <section className="border-t border-[#0B1B4D]/10 bg-white px-6 py-8 md:px-14">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 text-sm text-[#0B1B4D]/75">
          <span>Questions about availability or leasing?</span>
          <Link
            href="/contact"
            className="font-medium text-[#0B1B4D] underline underline-offset-4 hover:text-[#142D7A]"
          >
            Contact our leasing team →
          </Link>
        </div>
      </section>
    </main>
  );
}
