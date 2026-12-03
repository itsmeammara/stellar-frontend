'use client';

import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Reveal } from '@/components/Reveal';
import { StickyFeaturedProperties } from '@/components/StickyFeaturedProperties';
import { WaveBlock, WaveWords } from '@/components/WaveText';
import type { Project } from '@/types/project';

interface HomeContentProps {
  projects: Project[];
}

const HERO_POSTER_URL =
  'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=2000&q=85';

const HERO_HIGHLIGHTS = [
  {
    label: 'Approach',
    title: 'Long-Term Vision Across Five Boroughs',
    href: '/approach',
    imageUrl:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80',
  },
  {
    label: 'Affordable Housing',
    title: 'We Build Housing That Supports All New Yorkers',
    href: '/purpose',
    imageUrl: '/images/affordable-housing-hero.jpg',
  },
  {
    label: 'New Development',
    title: 'Designing Modern Landmarks for City Living',
    href: '/capabilities/development-and-construction',
    imageUrl:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80',
  },
];

const COMMUNITY_BANNER_URL =
  'https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&w=2000&q=85';

const TALK_LEFT_IMAGE =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85';

const TALK_RIGHT_IMAGE =
  'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=900&q=85';

const BOROUGHS = [
  {
    name: 'Manhattan',
    imageUrl:
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1400&q=85',
    caption: 'Upper West Side, SoHo & Lower Manhattan',
  },
  {
    name: 'Brooklyn',
    imageUrl:
      'https://images.unsplash.com/photo-1555109307-f7d9da25c244?auto=format&fit=crop&w=1400&q=85',
    caption: 'Historic brownstone blocks & waterfront residences',
  },
  {
    name: 'Queens',
    imageUrl:
      'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1400&q=85',
    caption: 'Vibrant transit-connected neighborhoods',
  },
  {
    name: 'Bronx',
    imageUrl:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1400&q=85',
    caption: 'Grand Concourse & community-anchored housing',
  },
  {
    name: 'Westchester',
    imageUrl:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=85',
    caption: 'Tree-lined avenues & commuter-friendly estates',
  },
];

const KEY_FIGURES_ROW_1 = [
  { numValue: 40, prefix: '', suffix: '+', label: 'Years in business' },
  { numValue: 12000, prefix: '', suffix: '+', label: 'Apartments' },
  { numValue: 100, prefix: '', suffix: '+', label: 'Properties' },
];

const KEY_FIGURES_ROW_2 = [
  { numValue: 3, prefix: '', suffix: 'M+', label: 'Sqft of Office & Retail' },
  { numValue: 2, prefix: '$', suffix: 'B+', label: 'In acquisitions since 2011' },
  { numValue: 500, prefix: '', suffix: '+', label: 'Employees' },
];

const FALLBACK_FEATURED_ITEMS = [
  {
    title: 'One Soho Square',
    subtitle: 'Commercial & Retail',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
    href: '/work/one-soho-square',
  },
  {
    title: 'The Paris on the Upper West Side',
    subtitle: 'Residential',
    image:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1600&q=85',
    href: '/work/the-paris-upper-west-side',
  },
  {
    title: '220 Riverside Boulevard',
    subtitle: 'Waterfront Residential',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85',
    href: '/work/220-riverside-boulevard',
  },
  {
    title: '156 William Street',
    subtitle: 'Commercial',
    image:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1600&q=85',
    href: '/work/156-william-street',
  },
];

const CAPABILITY_CARDS = [
  {
    title: 'Acquisitions & Investments',
    href: '/approach',
    imageUrl:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Leasing & Operations',
    href: '/properties',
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
    href: '/properties',
    imageUrl:
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1000&q=85',
  },
];

const LATEST_NEWS = [
  {
    publication: 'COMMERCIAL OBSERVER',
    headline:
      'Stellar Management Unveils Capital Upgrades Across Lower Manhattan Office Portfolio',
    excerpt:
      'New architectural lobbies, tenant lounges, and sustainability retrofits bring modern workplace hospitality to 156 William Street.',
    readTime: '4 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85',
  },
  {
    publication: 'NEWS 12 BROOKLYN',
    headline:
      'Community Partnerships Expand Youth & Cultural Programming Across Brooklyn Residences',
    excerpt:
      'Stellar’s neighborhood initiative funds local arts workshops and green courtyard spaces for families across the borough.',
    readTime: '3 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1555109307-f7d9da25c244?auto=format&fit=crop&w=1000&q=85',
  },
];

interface InlinePhotoProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function InlinePhoto({
  src,
  fallbackSrc,
  alt,
  progress,
  range,
}: InlinePhotoProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const clipPath = useTransform(
    progress,
    range,
    ['inset(100% 0 0 0)', 'inset(0% 0 0 0)'],
  );
  const scale = useTransform(progress, range, [1.18, 1]);

  return (
    <motion.span
      style={{ clipPath }}
      className="relative mx-2 inline-block h-[0.82em] w-[1.75em] overflow-hidden rounded-sm bg-zinc-200 align-middle sm:mx-3"
    >
      <motion.span style={{ scale }} className="relative block h-full w-full">
        <Image
          src={imgSrc}
          alt={alt}
          fill
          sizes="(max-width: 768px) 96px, 160px"
          onError={() => {
            if (imgSrc !== fallbackSrc) {
              setImgSrc(fallbackSrc);
            }
          }}
          className="object-cover"
        />
      </motion.span>
    </motion.span>
  );
}

function ScrubMaskedText({
  children,
  progress,
  range,
  className = '',
}: {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
}) {
  const y = useTransform(progress, range, ['100%', '0%']);
  const opacity = useTransform(progress, range, [0, 1]);

  return (
    <span className={`inline-block overflow-hidden align-bottom ${className}`}>
      <motion.span style={{ y, opacity }} className="inline-block">
        {children}
      </motion.span>
    </span>
  );
}

function ScrubItalicWipe({
  children,
  progress,
  range,
  className = '',
}: {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
}) {
  const clipPath = useTransform(
    progress,
    range,
    ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'],
  );
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <motion.span
      style={{ clipPath, opacity }}
      className={`inline-block font-serif italic ${className}`}
    >
      {children}
    </motion.span>
  );
}

function CommunityParallaxInner({
  containerRef,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const communityY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <motion.div
      style={{ y: communityY }}
      className="relative h-full w-full scale-110"
    >
      <Image
        src={COMMUNITY_BANNER_URL}
        alt="New York City community and neighborhood life"
        fill
        sizes="100vw"
        className="object-cover"
      />
    </motion.div>
  );
}

export function HomeContent({ projects }: HomeContentProps) {
  const [layerStack, setLayerStack] = useState<
    Array<{ id: number; boroughIndex: number }>
  >([{ id: 0, boroughIndex: 0 }]);
  const [activeHighlightIndex, setActiveHighlightIndex] = useState(0);
  const [isHighlightPaused, setIsHighlightPaused] = useState(false);
  const [showFloatingCta, setShowFloatingCta] = useState(false);
  const [mounted, setMounted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const whatWeDoRef = useRef<HTMLElement>(null);
  const backyardRef = useRef<HTMLElement>(null);
  const isBackyardInView = useInView(backyardRef, { once: true, amount: 0.15 });
  const { scrollYProgress: backyardRawProgress } = useScroll({
    target: backyardRef,
    offset: ['start end', 'end start'],
  });
  const backyardSmoothProgress = useSpring(backyardRawProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const backyardRotateX = useTransform(
    backyardSmoothProgress,
    [0, 0.5, 1],
    [5, 0, -5],
  );
  const backyardImageY = useTransform(
    backyardSmoothProgress,
    [0, 1],
    ['-8%', '8%'],
  );
  const keyFiguresRef = useRef<HTMLElement>(null);
  const keyFiguresGridRef = useRef<HTMLDivElement>(null);
  const isGridInView = useInView(keyFiguresGridRef, { once: true, amount: 0.2 });

  const capabilitiesSectionRef = useRef<HTMLElement>(null);
  const capabilitiesViewportRef = useRef<HTMLDivElement>(null);
  const capabilitiesTrackRef = useRef<HTMLDivElement>(null);
  const isCapabilitiesInView = useInView(capabilitiesSectionRef, {
    once: true,
    amount: 0.15,
  });
  const [capDragWidth, setCapDragWidth] = useState(0);
  const [isDraggingCap, setIsDraggingCap] = useState(false);
  const [capCursorActive, setCapCursorActive] = useState(false);
  const [capMouseDown, setCapMouseDown] = useState(false);
  const capHasDraggedRef = useRef(false);

  const capCursorX = useMotionValue(-100);
  const capCursorY = useMotionValue(-100);
  const capSpringX = useSpring(capCursorX, { stiffness: 400, damping: 32 });
  const capSpringY = useSpring(capCursorY, { stiffness: 400, damping: 32 });

  const talkRef = useRef<HTMLElement>(null);
  const { scrollYProgress: talkRawProgress } = useScroll({
    target: talkRef,
    offset: ['start 90%', 'center 45%'],
  });
  const talkSmoothProgress = useSpring(talkRawProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const talkLeftX = useTransform(talkSmoothProgress, [0, 1], ['12%', '-6%']);
  const talkRightX = useTransform(talkSmoothProgress, [0, 1], ['-12%', '6%']);
  const talkBuildingY = useTransform(talkSmoothProgress, [0, 1], [24, -24]);
  const talkBuildingScale = useTransform(
    talkSmoothProgress,
    [0, 1],
    [1.08, 1],
  );
  const talkContentY = useTransform(talkSmoothProgress, [0.2, 0.85], [32, 0]);
  const talkContentOpacity = useTransform(
    talkSmoothProgress,
    [0.2, 0.85],
    [0, 1],
  );
  const talkContentScale = useTransform(
    talkSmoothProgress,
    [0.2, 0.85],
    [0.96, 1],
  );

  useEffect(() => {
    const viewport = capabilitiesViewportRef.current;
    const track = capabilitiesTrackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setCapDragWidth(overflow);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress: keyFiguresRawProgress } = useScroll({
    target: keyFiguresRef,
    offset: ['start 75%', 'start 20%'],
  });
  const keyFiguresProgress = useSpring(keyFiguresRawProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const keyFiguresBg = useTransform(
    keyFiguresProgress,
    [0, 1],
    ['#FFFFFF', '#0B1B4D'],
  );
  const keyFiguresTextColor = useTransform(
    keyFiguresProgress,
    [0, 1],
    ['#0B1B4D', '#FFFFFF'],
  );
  const keyFiguresSubtitleColor = useTransform(
    keyFiguresProgress,
    [0, 1],
    ['#4B5563', 'rgba(255, 255, 255, 0.75)'],
  );

  const { scrollYProgress: whatWeDoRawProgress } = useScroll({
    target: whatWeDoRef,
    offset: ['start 90%', 'center 45%'],
  });
  const whatWeDoProgress = useSpring(whatWeDoRawProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const eyebrowY = useTransform(whatWeDoProgress, [0, 0.25], ['100%', '0%']);
  const eyebrowOpacity = useTransform(whatWeDoProgress, [0, 0.25], [0, 1]);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
    }
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isHighlightPaused) return;
    const interval = setInterval(() => {
      setActiveHighlightIndex((prev) => (prev + 1) % HERO_HIGHLIGHTS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHighlightPaused]);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setShowFloatingCta(rect.bottom <= 100);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { scrollY } = useScroll();
  const heroImageY = useTransform(scrollY, [0, 750], ['0%', '18%']);
  const heroImageScale = useTransform(scrollY, [0, 750], [1, 1.1]);
  const heroContentY = useTransform(scrollY, [0, 750], [0, -60]);
  const heroContentOpacity = useTransform(scrollY, [0, 750], [1, 0.2]);

  const communityRef = useRef<HTMLDivElement | null>(null);

  const activeBoroughIndex = layerStack[layerStack.length - 1].boroughIndex;
  const handleSelectBorough = (index: number) => {
    setLayerStack((prev) => {
      const current = prev[prev.length - 1];
      if (current && current.boroughIndex === index) return prev;
      return [...prev.slice(-3), { id: Date.now() + index, boroughIndex: index }];
    });
  };
  const activeHighlight = HERO_HIGHLIGHTS[activeHighlightIndex];
  const featuredItems =
    projects.length > 0
      ? projects.slice(0, 4).map((project) => ({
          title: project.titleEn,
          subtitle: project.category,
          image: project.imageUrl,
          href: `/work/${project.slug}`,
        }))
      : FALLBACK_FEATURED_ITEMS;

  return (
    <div className="overflow-x-clip bg-white text-[#111111]">
      {/* 1. Hero Section */}
      <section
        ref={heroRef}
        className="relative -mt-16 flex min-h-screen flex-col justify-between overflow-hidden px-6 pb-12 pt-32 text-white md:px-12 md:pb-16"
      >
        <div className="absolute inset-0 overflow-hidden bg-[#0B1B4D]">
          <motion.div
            style={{ y: heroImageY, scale: heroImageScale }}
            className="relative h-full w-full"
          >
            <video
              ref={videoRef}
              src="/videos/hero.mp4"
              autoPlay
              loop
              muted
              playsInline
              poster={HERO_POSTER_URL}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/40"
        />

        <motion.div
          style={{ y: heroContentY, opacity: heroContentOpacity }}
          className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between"
        >
          <div className="pt-8 md:pt-14">
            <h1 className="max-w-3xl font-sans text-5xl font-light leading-[1.03] tracking-tight text-white sm:text-7xl md:text-8xl">
              <motion.span
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.75,
                  delay: 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="block"
              >
                We help
              </motion.span>
              <motion.span
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.75,
                  delay: 0.16,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="block"
              >
                New Yorkers
              </motion.span>
              <motion.span
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.75,
                  delay: 0.26,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="block"
              >
                find{' '}
                <span className="font-serif italic font-light text-white">
                  home
                </span>
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.38,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 max-w-md text-sm leading-relaxed text-white/85 sm:text-base"
            >
              Since 1985, creating, investing, developing &amp; living NYC real
              estate.
            </motion.p>
          </div>

          <div className="mt-12 flex items-end justify-between gap-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="hidden flex-col items-center gap-3 sm:flex"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/60 [writing-mode:vertical-rl]">
                Scroll
              </span>
              <div className="relative h-14 w-px overflow-hidden bg-white/25">
                <motion.span
                  animate={{ y: ['-100%', '100%'] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute inset-x-0 top-0 h-1/2 bg-white"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              onMouseEnter={() => setIsHighlightPaused(true)}
              onMouseLeave={() => setIsHighlightPaused(false)}
              className="ml-auto flex w-full max-w-xs flex-col gap-3 sm:max-w-sm"
            >
              <Link
                href={activeHighlight.href}
                className="group block overflow-hidden rounded-sm border border-white/20 bg-black/55 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/50 hover:bg-black/75"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeHighlight.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/75">
                        {activeHighlight.label}
                      </span>
                      <span className="font-mono text-xs text-white transition-transform duration-300 group-hover:translate-x-1.5">
                        →
                      </span>
                    </div>
                    <div className="mt-3 flex items-center gap-4">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-sm bg-white/10">
                        <Image
                          src={activeHighlight.imageUrl}
                          alt={activeHighlight.label}
                          fill
                          sizes="64px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <p className="font-serif text-lg font-light leading-snug text-white sm:text-xl">
                        {activeHighlight.title}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4 flex items-center gap-1.5">
                  {HERO_HIGHLIGHTS.map((item, idx) => (
                    <span
                      key={item.label}
                      className={`h-0.5 rounded-full transition-all duration-300 ${
                        idx === activeHighlightIndex
                          ? 'w-6 bg-white'
                          : 'w-2.5 bg-white/30'
                      }`}
                    />
                  ))}
                </div>
              </Link>

              <Link
                href="/properties"
                className="group flex w-full items-center justify-between rounded-sm bg-white px-6 py-4 font-sans text-sm font-medium text-[#0B1B4D] transition-all duration-300 hover:-translate-y-1 hover:bg-zinc-100"
              >
                <span>Rent now</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 2. WHAT WE DO (Inline-Image Headline) */}
      <section
        ref={whatWeDoRef}
        className="mx-auto max-w-6xl bg-white px-6 py-28 text-center md:px-12 md:py-36"
      >
        <div className="mb-8 overflow-hidden">
          <motion.p
            style={{ y: eyebrowY, opacity: eyebrowOpacity }}
            className="font-mono text-xs uppercase tracking-[0.28em] text-[#0B1B4D]"
          >
            WHAT WE DO
          </motion.p>
        </div>

        <h2 className="font-sans text-3xl font-light leading-[1.35] tracking-tight text-[#111111] sm:text-5xl md:text-6xl">
          <span className="block">
            <ScrubMaskedText progress={whatWeDoProgress} range={[0.1, 0.4]}>
              From&nbsp;
            </ScrubMaskedText>
            <ScrubItalicWipe progress={whatWeDoProgress} range={[0.16, 0.44]}>
              historic
            </ScrubItalicWipe>
            <ScrubMaskedText progress={whatWeDoProgress} range={[0.1, 0.4]}>
              &nbsp;blocks
            </ScrubMaskedText>
            <InlinePhoto
              src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80"
              fallbackSrc="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80"
              alt="Historic New York residential block"
              progress={whatWeDoProgress}
              range={[0.15, 0.45]}
            />
          </span>
          <span className="block">
            <ScrubMaskedText progress={whatWeDoProgress} range={[0.25, 0.55]}>
              to&nbsp;
            </ScrubMaskedText>
            <ScrubItalicWipe progress={whatWeDoProgress} range={[0.31, 0.59]}>
              new
            </ScrubItalicWipe>
            <ScrubMaskedText progress={whatWeDoProgress} range={[0.25, 0.55]}>
              &nbsp;developments,
            </ScrubMaskedText>
          </span>
          <span className="block">
            <ScrubMaskedText progress={whatWeDoProgress} range={[0.4, 0.7]}>
              we create the&nbsp;
            </ScrubMaskedText>
            <ScrubItalicWipe progress={whatWeDoProgress} range={[0.46, 0.74]}>
              spaces
            </ScrubItalicWipe>
            <InlinePhoto
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
              fallbackSrc="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
              alt="Modern New York architecture"
              progress={whatWeDoProgress}
              range={[0.45, 0.75]}
            />
          </span>
          <span className="block">
            <ScrubMaskedText progress={whatWeDoProgress} range={[0.55, 0.85]}>
              where New Yorkers live, work
            </ScrubMaskedText>
            <InlinePhoto
              src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80"
              fallbackSrc="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80"
              alt="New York neighborhood waterfront"
              progress={whatWeDoProgress}
              range={[0.6, 0.9]}
            />
          </span>
          <span className="block text-[#0B1B4D]">
            <ScrubMaskedText progress={whatWeDoProgress} range={[0.7, 0.95]}>
              <span className="font-serif italic">&amp;&nbsp;</span>
            </ScrubMaskedText>
            <ScrubItalicWipe
              progress={whatWeDoProgress}
              range={[0.76, 0.98]}
              className="text-[#0B1B4D]"
            >
              thrive
            </ScrubItalicWipe>
          </span>
        </h2>
      </section>

      {/* 3. Explore Our Backyard (Interactive Boroughs Section) */}
      <section
        ref={backyardRef}
        className="border-t border-black/10 bg-white px-6 py-24 md:px-12 md:py-32"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={
                isBackyardInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 24 }
              }
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans text-4xl font-light leading-[1.08] tracking-tight text-[#111111] sm:text-5xl md:text-6xl"
            >
              Explore our
              <br />
              <span className="font-serif italic text-[#0B1B4D]">
                backyard
              </span>
            </motion.h2>

            <div className="relative z-10 mt-12 border-t border-black/15">
              {BOROUGHS.map((borough, index) => {
                const isActive = activeBoroughIndex === index;
                return (
                  <motion.button
                    key={borough.name}
                    type="button"
                    initial={{ opacity: 0, y: 24 }}
                    animate={
                      isBackyardInView
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 24 }
                    }
                    transition={{
                      duration: 0.65,
                      delay: 0.08 + index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => handleSelectBorough(index)}
                    onFocus={() => handleSelectBorough(index)}
                    onClick={() => handleSelectBorough(index)}
                    className={`group flex w-full cursor-pointer items-center justify-between border-b py-5 text-left transition-colors duration-300 ${
                      isActive
                        ? 'border-[#0B1B4D] text-[#0B1B4D]'
                        : 'border-black/15 text-[#111111] hover:border-[#0B1B4D] hover:text-[#0B1B4D]'
                    }`}
                  >
                    <span
                      className={`font-serif text-2xl font-light transition-transform duration-300 sm:text-3xl ${
                        isActive
                          ? 'translate-x-2'
                          : 'group-hover:translate-x-2'
                      }`}
                    >
                      {borough.name}
                    </span>
                    <motion.span
                      animate={{ rotate: isActive ? -45 : 0 }}
                      transition={{
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`inline-block font-mono text-sm transition-colors duration-300 ${
                        isActive
                          ? 'text-[#0B1B4D]'
                          : 'text-zinc-400 group-hover:text-[#0B1B4D]'
                      }`}
                    >
                      →
                    </motion.span>
                  </motion.button>
                );
              })}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={
                isBackyardInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 24 }
              }
              transition={{
                duration: 0.65,
                delay: 0.38,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-10 max-w-md text-sm leading-relaxed text-zinc-600 sm:text-base"
            >
              From quiet corners to bustling avenues, see what&apos;s
              available across our New York portfolio.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={
                isBackyardInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 24 }
              }
              transition={{
                duration: 0.65,
                delay: 0.44,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6"
            >
              <Link
                href="/properties"
                className="group inline-flex items-center gap-3 rounded-full border border-[#0B1B4D]/30 px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#0B1B4D] transition-all duration-300 hover:-translate-y-1 hover:bg-[#0B1B4D] hover:text-white"
              >
                <span>View all neighborhoods</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={
              isBackyardInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 24 }
            }
            transition={{
              duration: 0.7,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ perspective: 1200 }}
            className="lg:col-span-6"
          >
            <motion.div
              style={{ rotateX: backyardRotateX }}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-zinc-100"
            >
              {layerStack.map((layer) => {
                const borough = BOROUGHS[layer.boroughIndex];
                const isInitialLayer = layer.id === 0;
                return (
                  <motion.div
                    key={layer.id}
                    initial={
                      isInitialLayer
                        ? false
                        : { clipPath: 'inset(100% 100% 0% 0%)', scale: 1.08 }
                    }
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <motion.div
                      style={{ y: backyardImageY, scale: 1.15 }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={borough.imageUrl}
                        alt={`${borough.name} New York skyline`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </motion.div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-6 text-white">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/75">
                        {borough.name}
                      </p>
                      <p className="mt-1 font-serif text-xl font-light text-white">
                        {borough.caption}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4. KEY FIGURES (Deep Navy #0B1B4D Band) */}
      <motion.section
        ref={keyFiguresRef}
        style={{ backgroundColor: keyFiguresBg }}
        className="w-full px-6 py-24 md:px-12 md:py-36"
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <motion.p
              style={{ color: keyFiguresSubtitleColor }}
              className="mb-6 font-mono text-xs uppercase tracking-[0.28em]"
            >
              KEY FIGURES
            </motion.p>

            <motion.h2
              style={{ color: keyFiguresTextColor }}
              className="mx-auto max-w-4xl font-serif text-4xl font-light leading-[1.1] tracking-tight sm:text-6xl"
            >
              Where numbers reflect{' '}
              <span className="italic opacity-90">
                people, places, and purpose
              </span>
            </motion.h2>
          </div>

          <motion.div
            ref={keyFiguresGridRef}
            initial={{ opacity: 0 }}
            animate={isGridInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-20 border-y border-white/20"
          >
            <div className="grid divide-y divide-white/20 border-b border-white/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {KEY_FIGURES_ROW_1.map((figure, index) => (
                <motion.div
                  key={figure.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={
                    isGridInView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 24 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="px-6 py-10 text-center sm:px-8 sm:py-12"
                >
                  <motion.p
                    style={{ color: keyFiguresTextColor }}
                    className="font-serif text-5xl font-light tracking-tight sm:text-6xl"
                  >
                    <AnimatedCounter
                      value={figure.numValue}
                      prefix={figure.prefix}
                      suffix={figure.suffix}
                      duration={1.4}
                      trigger={isGridInView}
                    />
                  </motion.p>
                  <motion.p
                    style={{ color: keyFiguresSubtitleColor }}
                    className="mt-3 font-mono text-xs uppercase tracking-[0.2em]"
                  >
                    {figure.label}
                  </motion.p>
                </motion.div>
              ))}
            </div>

            <div className="grid divide-y divide-white/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {KEY_FIGURES_ROW_2.map((figure, index) => (
                <motion.div
                  key={figure.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={
                    isGridInView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 24 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: (3 + index) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="px-6 py-10 text-center sm:px-8 sm:py-12"
                >
                  <motion.p
                    style={{ color: keyFiguresTextColor }}
                    className="font-serif text-5xl font-light tracking-tight sm:text-6xl"
                  >
                    <AnimatedCounter
                      value={figure.numValue}
                      prefix={figure.prefix}
                      suffix={figure.suffix}
                      duration={1.4}
                      trigger={isGridInView}
                    />
                  </motion.p>
                  <motion.p
                    style={{ color: keyFiguresSubtitleColor }}
                    className="mt-3 font-mono text-xs uppercase tracking-[0.2em]"
                  >
                    {figure.label}
                  </motion.p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 5. Featured Properties Sticky Scroll-Driven Slider */}
      <StickyFeaturedProperties items={featuredItems} />

      {/* 6. ABOUT US + Full-Width Community Banner */}
      <section className="bg-white px-6 py-24 text-center md:px-12 md:py-32">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.28em] text-[#0B1B4D]">
              ABOUT US
            </p>
          </Reveal>

          <h2 className="font-sans text-3xl font-light leading-[1.2] tracking-tight text-[#111111] sm:text-5xl md:text-6xl">
            <WaveBlock>
              <WaveWords text="We don't just invest in properties – we invest in people, communities, and the future of" />
              <WaveWords
                text="New York City"
                className="font-serif italic text-[#0B1B4D]"
              />
            </WaveBlock>
          </h2>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              We take a hands-on approach to every asset – unlocking intrinsic
              value to ensure our properties thrive while enhancing the
              communities we serve.
            </p>
            <div className="mt-10">
              <Link
                href="/about"
                className="inline-flex items-center gap-3 rounded-full bg-[#0B1B4D] px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#13296b]"
              >
                <span>Learn more</span>
                <span>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <div
        ref={communityRef}
        className="relative h-[65vh] w-full overflow-hidden border-y border-black/10 bg-zinc-100"
      >
        {mounted ? (
          <CommunityParallaxInner containerRef={communityRef} />
        ) : (
          <div className="relative h-full w-full scale-110">
            <Image
              src={COMMUNITY_BANNER_URL}
              alt="New York City community and neighborhood life"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>

      {/* 7. Our Capabilities (Horizontal 4-Card Carousel) */}
      <section
        ref={capabilitiesSectionRef}
        className="bg-white px-6 py-24 md:px-12 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={
                isCapabilitiesInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 24 }
              }
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans text-4xl font-light tracking-tight text-[#111111] sm:text-6xl"
            >
              Our{' '}
              <span className="font-serif italic text-[#0B1B4D]">
                capabilities
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={
                isCapabilitiesInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 24 }
              }
              transition={{
                duration: 0.7,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-sm text-sm leading-relaxed text-zinc-600 sm:text-base"
            >
              A full-service, hands-on approach to New York real estate.
            </motion.p>
          </div>

          <div
            ref={capabilitiesViewportRef}
            onMouseEnter={(e) => {
              capCursorX.set(e.clientX);
              capCursorY.set(e.clientY);
              setCapCursorActive(true);
            }}
            onMouseMove={(e) => {
              capCursorX.set(e.clientX);
              capCursorY.set(e.clientY);
              if (!capCursorActive) setCapCursorActive(true);
            }}
            onMouseDown={() => setCapMouseDown(true)}
            onMouseUp={() => setCapMouseDown(false)}
            onMouseLeave={() => {
              setCapCursorActive(false);
              setCapMouseDown(false);
            }}
            className="relative mt-14 cursor-grab overflow-hidden pb-4 select-none active:cursor-grabbing"
          >
            {/* Custom 'Drag' cursor pill (desktop only) */}
            <motion.div
              aria-hidden="true"
              style={{ x: capSpringX, y: capSpringY }}
              initial={false}
              animate={{
                scale: capCursorActive ? (capMouseDown ? 0.88 : 1) : 0,
                opacity: capCursorActive ? 1 : 0,
              }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none fixed left-0 top-0 z-50 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#0B1B4D] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white shadow-xl md:flex"
            >
              Drag
            </motion.div>

            <motion.div
              ref={capabilitiesTrackRef}
              drag="x"
              dragConstraints={{ left: -capDragWidth, right: 0 }}
              dragElastic={0.12}
              dragTransition={{ bounceStiffness: 300, bounceDamping: 30 }}
              onDragStart={() => {
                capHasDraggedRef.current = true;
                setIsDraggingCap(true);
              }}
              onDragEnd={() => {
                setIsDraggingCap(false);
                setTimeout(() => {
                  capHasDraggedRef.current = false;
                }, 80);
              }}
              className="flex w-max gap-6"
            >
              {CAPABILITY_CARDS.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={
                    isCapabilitiesInView
                      ? {
                          opacity: 1,
                          y: 0,
                          scale: isDraggingCap ? 0.98 : 1,
                        }
                      : { opacity: 0, y: 24, scale: 1 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: 0.1 + index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="w-[270px] shrink-0 sm:w-[320px] md:w-[340px]"
                >
                  <Link
                    href={card.href}
                    draggable={false}
                    onClick={(e) => {
                      if (capHasDraggedRef.current) {
                        e.preventDefault();
                      }
                    }}
                    className="group relative block aspect-[3/4] w-full overflow-hidden rounded-sm bg-zinc-100"
                  >
                    <Image
                      src={card.imageUrl}
                      alt={card.title}
                      fill
                      draggable={false}
                      sizes="(max-width: 768px) 270px, 340px"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. Latest News */}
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

      {/* 9. Let's Talk Real Estate (Framed CTA) */}
      <section
        ref={talkRef}
        className="relative overflow-hidden bg-[#EEF4FA] px-6 py-28 md:px-12 md:py-36"
      >
        <motion.div
          style={{ x: talkLeftX, y: talkBuildingY }}
          className="pointer-events-none absolute inset-y-8 left-0 hidden w-44 overflow-hidden rounded-r-sm md:block lg:w-64"
        >
          <motion.div
            style={{ scale: talkBuildingScale }}
            className="relative h-full w-full"
          >
            <Image
              src={TALK_LEFT_IMAGE}
              alt="New York facade"
              fill
              sizes="256px"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
        <motion.div
          style={{ x: talkRightX, y: talkBuildingY }}
          className="pointer-events-none absolute inset-y-8 right-0 hidden w-44 overflow-hidden rounded-l-sm md:block lg:w-64"
        >
          <motion.div
            style={{ scale: talkBuildingScale }}
            className="relative h-full w-full"
          >
            <Image
              src={TALK_RIGHT_IMAGE}
              alt="New York architecture"
              fill
              sizes="256px"
              className="object-cover"
            />
          </motion.div>
        </motion.div>

        <motion.div
          style={{
            y: talkContentY,
            opacity: talkContentOpacity,
            scale: talkContentScale,
          }}
          className="relative z-10 mx-auto max-w-2xl text-center"
        >
          <h2 className="font-sans text-4xl font-light leading-[1.08] tracking-tight text-[#111111] sm:text-6xl">
            Let&apos;s{' '}
            <span className="font-serif italic text-[#0B1B4D]">talk</span>{' '}
            Real Estate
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

      {/* Floating Bottom-Right Rent With Us Pill */}
      <AnimatePresence initial={false}>
        {showFloatingCta && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 right-6 z-40"
          >
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 rounded-full bg-[#0B1B4D] px-6 py-3 font-sans text-xs font-medium tracking-wide text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#13296b] hover:shadow-xl"
            >
              <span>Rent with us</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
