'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { Reveal } from '@/components/Reveal';
import { WaveBlock } from '@/components/WaveText';

interface MapPin {
  name: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  kind: 'borough' | 'neighborhood';
  tagline: string;
}

const MAP_PINS: MapPin[] = [
  // 5 Main Boroughs / Regions
  {
    name: 'Westchester',
    x: 62,
    y: 12,
    kind: 'borough',
    tagline: 'Riverfront towns & suburban convenience',
  },
  {
    name: 'Bronx',
    x: 56,
    y: 28,
    kind: 'borough',
    tagline: 'Botanical gardens & historic boulevards',
  },
  {
    name: 'Manhattan',
    x: 37,
    y: 44,
    kind: 'borough',
    tagline: 'Iconic skyline & cultural landmarks',
  },
  {
    name: 'Queens',
    x: 68,
    y: 54,
    kind: 'borough',
    tagline: 'Vibrant dining & waterfront parks',
  },
  {
    name: 'Brooklyn',
    x: 50,
    y: 74,
    kind: 'borough',
    tagline: 'Brownstone blocks & creative energy',
  },
  // Select Neighborhoods
  {
    name: 'Upper West Side',
    x: 34,
    y: 38,
    kind: 'neighborhood',
    tagline: 'Between Central Park & Riverside Park',
  },
  {
    name: 'Upper East Side',
    x: 42,
    y: 40,
    kind: 'neighborhood',
    tagline: 'Museum Mile & tree-lined avenues',
  },
  {
    name: 'Midtown Manhattan',
    x: 39,
    y: 49,
    kind: 'neighborhood',
    tagline: 'Central transit & skyline living',
  },
  {
    name: 'Lower Manhattan',
    x: 34,
    y: 61,
    kind: 'neighborhood',
    tagline: 'Historic streets & harbor views',
  },
  {
    name: 'Tribeca',
    x: 30,
    y: 57,
    kind: 'neighborhood',
    tagline: 'Cobblestone lofts & riverfront parks',
  },
  {
    name: 'Greenpoint',
    x: 53,
    y: 62,
    kind: 'neighborhood',
    tagline: 'Waterfront cafes & indie boutiques',
  },
];

const EXPLORE_NEIGHBORHOODS = [
  {
    name: 'Manhattan',
    subtitle: 'Iconic avenues & skyline views',
    image:
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Upper West Side',
    subtitle: 'Pre-war charm beside Riverside Park',
    image:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Brooklyn',
    subtitle: 'Historic brownstones & waterfront living',
    image:
      'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Queens',
    subtitle: 'Dynamic neighborhoods & riverfront parks',
    image:
      'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Bronx',
    subtitle: 'Lush parkland & grand architecture',
    image:
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Lower Manhattan',
    subtitle: 'Downtown energy & harbor views',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Upper Manhattan',
    subtitle: 'Fort Tryon views & classic residences',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Tribeca',
    subtitle: 'Cobblestone streets & modern lofts',
    image:
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Westchester',
    subtitle: 'Leafy communities minutes from Midtown',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Midtown Manhattan',
    subtitle: 'Steps from Grand Central & Bryant Park',
    image:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Upper East Side',
    subtitle: 'Museum Mile & serene residential blocks',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85',
  },
];

export default function NeighborhoodsPage() {
  const router = useRouter();
  const trackRef = useRef<HTMLDivElement>(null);

  const [hoveredPin, setHoveredPin] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0.18);
  const [isDragging, setIsDragging] = useState(false);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(1);
      return;
    }
    setScrollProgress(Math.min(1, Math.max(0.12, el.scrollLeft / maxScroll)));
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || !dragStateRef.current.active) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = x - dragStateRef.current.startX;
    if (Math.abs(walk) > 6) {
      dragStateRef.current.moved = true;
    }
    el.scrollLeft = dragStateRef.current.scrollLeft - walk * 1.2;
  };

  const stopDragging = () => {
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  return (
    <main className="bg-white text-[#0B1B4D]">
      {/* 1. Deep Navy Interactive NYC Map Hero */}
      <section className="min-h-[88vh] bg-[#0B1B4D] px-6 pb-16 pt-28 text-white md:px-14 md:pb-24 md:pt-32">
        <div className="mx-auto grid min-h-[70vh] max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="flex h-full flex-col justify-between gap-12 lg:col-span-5">
            <div>
              <WaveBlock>
                <h1 className="text-5xl font-medium leading-[1.04] tracking-tight text-white sm:text-6xl md:text-7xl">
                  <span className="font-serif font-light italic">Find</span> your{' '}
                  <span className="font-serif font-light italic">place</span>
                  <span className="block">in New York</span>
                </h1>
              </WaveBlock>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-md text-base leading-relaxed text-white/75 md:text-lg">
                  New York is a city of neighborhoods, each with its own rhythm, character, and way
                  of life.
                </p>
              </Reveal>
            </div>

            {/* Bottom-Left Legend */}
            <Reveal delay={0.2}>
              <div className="border-t border-white/15 pt-6">
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.24em] text-white/60">
                  CLICK PINS TO EXPLORE
                </p>
                <div className="flex flex-wrap items-center gap-6 text-xs text-white/85">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-white/25">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </span>
                    <span>New York City boroughs</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="h-3 w-3 rounded-full border border-white/70 bg-transparent" />
                    <span>Select neighborhoods</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Stylized Deep Navy SVG Map of NYC & Westchester */}
          <div className="relative lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-white/15 bg-[#08153E] shadow-2xl">
              {/* Subtle Street Grid & Borough Outlines SVG */}
              <svg
                viewBox="0 0 800 600"
                fill="none"
                aria-hidden="true"
                className="h-full w-full"
              >
                {/* Grid lines */}
                <defs>
                  <pattern
                    id="nyc-grid"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="#1A2F6E"
                      strokeWidth="0.75"
                      strokeOpacity="0.45"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="600" fill="url(#nyc-grid)" />

                {/* Hudson & East River stylized waterways */}
                <path
                  d="M 240 0 C 235 160, 220 280, 195 430 C 175 510, 150 560, 120 600"
                  stroke="#1A2F6E"
                  strokeWidth="22"
                  strokeOpacity="0.4"
                />
                <path
                  d="M 320 220 C 350 280, 355 340, 320 410"
                  stroke="#1A2F6E"
                  strokeWidth="10"
                  strokeOpacity="0.45"
                />

                {/* Westchester */}
                <path
                  d="M 310 20 L 580 20 L 560 155 L 330 140 Z"
                  fill="#0E215C"
                  stroke="#1A2F6E"
                  strokeWidth="1.5"
                />
                {/* Bronx */}
                <path
                  d="M 335 145 L 555 160 L 540 245 L 365 240 Z"
                  fill="#0E215C"
                  stroke="#1A2F6E"
                  strokeWidth="1.5"
                />
                {/* Manhattan */}
                <path
                  d="M 280 170 L 330 175 L 315 385 L 255 395 L 245 310 Z"
                  fill="#12276A"
                  stroke="#2B4696"
                  strokeWidth="1.5"
                />
                {/* Queens */}
                <path
                  d="M 365 255 L 620 245 L 660 390 L 470 420 L 355 340 Z"
                  fill="#0E215C"
                  stroke="#1A2F6E"
                  strokeWidth="1.5"
                />
                {/* Brooklyn */}
                <path
                  d="M 340 355 L 470 425 L 465 545 L 310 540 L 295 425 Z"
                  fill="#0E215C"
                  stroke="#1A2F6E"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Interactive Pins */}
              {MAP_PINS.map((pin) => {
                const isHovered = hoveredPin === pin.name;
                const isBorough = pin.kind === 'borough';

                return (
                  <button
                    key={pin.name}
                    type="button"
                    onMouseEnter={() => setHoveredPin(pin.name)}
                    onMouseLeave={() => setHoveredPin(null)}
                    onFocus={() => setHoveredPin(pin.name)}
                    onBlur={() => setHoveredPin(null)}
                    onClick={() =>
                      router.push(`/properties?neighborhood=${encodeURIComponent(pin.name)}`)
                    }
                    style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                  >
                    <span className="relative flex items-center gap-2">
                      {isBorough ? (
                        <span className="relative flex h-5 w-5 items-center justify-center">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/35" />
                          <span
                            className={`relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-[#0B1B4D] transition-transform duration-300 ${
                              isHovered ? 'scale-125 bg-white' : ''
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isHovered ? 'bg-[#0B1B4D]' : 'bg-white'
                              }`}
                            />
                          </span>
                        </span>
                      ) : (
                        <span
                          className={`h-3 w-3 rounded-full border border-white/80 bg-[#0B1B4D] transition-transform duration-300 ${
                            isHovered ? 'scale-150 border-white bg-white' : ''
                          }`}
                        />
                      )}

                      {isBorough && (
                        <span className="whitespace-nowrap rounded-full bg-[#08153E]/85 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white backdrop-blur-xs">
                          {pin.name}
                        </span>
                      )}
                    </span>

                    {/* Hover Tooltip */}
                    {isHovered && (
                      <div className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-3 w-48 -translate-x-1/2 rounded-sm bg-white px-3 py-2 text-left text-[#0B1B4D] shadow-xl">
                        <p className="text-xs font-semibold">{pin.name}</p>
                        <p className="mt-0.5 text-[11px] text-[#0B1B4D]/70">{pin.tagline}</p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Explore Locations (Draggable / Scrollable Horizontal Carousel) */}
      <section className="bg-white px-6 py-24 md:px-14 md:py-32">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <WaveBlock>
                <h2 className="text-4xl font-medium tracking-tight text-[#0B1B4D] sm:text-5xl">
                  <span className="font-serif font-light italic">Explore</span> locations
                </h2>
              </WaveBlock>
              <Reveal delay={0.1}>
                <p className="mt-3 text-base text-[#0B1B4D]/70">
                  Iconic neighborhoods offering diverse living across New York
                </p>
              </Reveal>
            </div>

            {/* Live Horizontal Progress Indicator Bar */}
            <div className="w-full max-w-xs">
              <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B1B4D]/55">
                <span>Drag or scroll</span>
                <span>{Math.round(scrollProgress * 100)}%</span>
              </div>
              <div className="h-[2px] w-full bg-[#0B1B4D]/15">
                <div
                  style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                  className="h-full bg-[#0B1B4D] transition-all duration-150"
                />
              </div>
            </div>
          </div>

          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={stopDragging}
            onMouseLeave={stopDragging}
            className={`flex gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
              isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
            }`}
          >
            {EXPLORE_NEIGHBORHOODS.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.25) }}
                className="w-[260px] shrink-0 sm:w-[300px] md:w-[320px]"
              >
                <Link
                  href={`/properties?neighborhood=${encodeURIComponent(item.name)}`}
                  onClick={(e) => {
                    if (dragStateRef.current.moved) {
                      e.preventDefault();
                    }
                  }}
                  draggable={false}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-sm bg-[#0B1B4D]"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 260px, 320px"
                    draggable={false}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#061133]/85 via-[#0B1B4D]/20 to-transparent"
                  />

                  {/* Subtle "Drag" pill badge on hover */}
                  <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0B1B4D] opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100">
                    Drag
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="text-2xl font-medium tracking-tight text-white">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs text-white/80">{item.subtitle}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Ready to Find Home? (Sky-Gradient CTA) */}
      <section className="bg-gradient-to-b from-[#D9ECFF] via-[#EEF6FF] to-[#F7FBFF] px-6 py-28 md:px-14 md:py-36">
        <div className="mx-auto max-w-3xl text-center">
          <WaveBlock>
            <h2 className="text-4xl font-medium leading-[1.1] tracking-tight text-[#0B1B4D] sm:text-5xl md:text-6xl">
              Ready to
              <span className="block">
                <span className="font-serif font-light italic">find</span> home?
              </span>
            </h2>
          </WaveBlock>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#0B1B4D]/75 md:text-lg">
              Your next home is waiting. Explore available apartments across the city and beyond.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10">
              <Link
                href="/properties"
                className="inline-flex items-center gap-3 rounded-full bg-[#0B1B4D] px-8 py-4 text-sm font-medium tracking-wide text-white transition-colors hover:bg-[#142D7A]"
              >
                <span>Start searching</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
