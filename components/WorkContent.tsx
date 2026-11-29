'use client';

import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import { Reveal } from '@/components/Reveal';
import { WaveBlock, WaveWords } from '@/components/WaveText';
import type { Project } from '@/types/project';

interface WorkContentProps {
  projects: Project[];
  hasError?: boolean;
}

type FilterKey = 'all' | 'residential' | 'commercial';

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'residential', label: 'Residential' },
  { key: 'commercial', label: 'Commercial' },
];

interface ParallaxPropertyCardProps {
  project: Project;
  index: number;
}

function ParallaxPropertyCard({ project, index }: ParallaxPropertyCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={index % 2 === 1 ? 'md:mt-20' : ''}
    >
      <Link
        href={`/work/${project.slug}`}
        className="group flex flex-col overflow-hidden border border-black/10 bg-white transition-colors duration-300 hover:border-[#0022FF]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
          <motion.div style={{ y }} className="relative h-full w-full scale-110">
            <Image
              src={project.imageUrl}
              alt={project.titleEn}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </motion.div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-baseline justify-between gap-4 border-b border-black/10 pb-5">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#0022FF]">
                0{index + 1} — {project.category}
              </span>
              <h2 className="mt-2 font-serif text-2xl font-light leading-snug text-[#111111] transition-colors group-hover:text-[#0022FF] sm:text-3xl">
                {project.titleEn}
              </h2>
            </div>
            <span className="shrink-0 font-mono text-xs uppercase tracking-wider text-zinc-500 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#0022FF]">
              View →
            </span>
          </div>

          <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-zinc-600">
            {project.descriptionEn}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

export function WorkContent({ projects, hasError = false }: WorkContentProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter((project) =>
      project.category.toLowerCase().includes(activeFilter),
    );
  }, [projects, activeFilter]);

  return (
    <section className="mx-auto max-w-7xl overflow-x-clip bg-white px-6 pb-20 pt-28 text-[#111111] md:px-12 md:pb-28 md:pt-36">
      <Reveal delay={0.05}>
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-[#0022FF]">
          Portfolio
        </p>
      </Reveal>
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <h1 className="max-w-3xl font-serif text-4xl font-light leading-[1.08] tracking-tight text-[#111111] sm:text-6xl">
          <WaveBlock delay={0.05}>
            <WaveWords text="Selected" />
            <WaveWords text="Properties" className="italic text-[#0022FF]" />
            <WaveWords text="Across New York" />
          </WaveBlock>
        </h1>

        {!hasError && projects.length > 0 && (
          <div
            role="tablist"
            aria-label="Filter properties"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-black/10 bg-[#f8f8f8] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`relative rounded-full px-5 py-2 font-mono text-xs uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-600 hover:text-[#0022FF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="property-filter-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#0022FF]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {hasError ? (
        <p className="mt-12 rounded-lg border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          Unable to load properties. Make sure the backend server is running.
        </p>
      ) : filteredProjects.length === 0 ? (
        <p className="mt-12 text-sm text-zinc-500">
          No properties match this category yet.
        </p>
      ) : (
        <motion.div
          layout
          className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ParallaxPropertyCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
