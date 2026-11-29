'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import { useState, type MouseEvent } from 'react';
import { Reveal } from '@/components/Reveal';
import { useApp } from '@/context/AppContext';
import type { Project } from '@/types/project';

interface FeaturedWorkProps {
  projects: Project[];
}

export function FeaturedWork({ projects }: FeaturedWorkProps) {
  const { language, playTone, t } = useApp();
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(-300);
  const previewX = useSpring(rawX, { stiffness: 220, damping: 24, mass: 0.5 });
  const previewY = useSpring(rawY, { stiffness: 220, damping: 24, mass: 0.5 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    rawX.set(event.clientX + 24);
    rawY.set(event.clientY - 90);
  };

  if (projects.length === 0) return null;

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative mx-auto max-w-6xl px-6 py-24 md:px-12"
    >
      <Reveal>
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-500">
              {t.home.featuredEyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-light tracking-tight text-[#f2f0eb] sm:text-5xl">
              {t.home.featuredTitle}
            </h2>
          </div>

          <Link
            href="/work"
            data-cursor="EXPLORE"
            onMouseEnter={() => playTone('hover')}
            onClick={() => playTone('nav')}
            className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-400 transition-colors hover:text-[#f2f0eb]"
          >
            {t.home.featuredAll} →
          </Link>
        </div>
      </Reveal>

      <div className="border-t border-white/10">
        {projects.slice(0, 3).map((project, index) => {
          const title = language === 'en' ? project.titleEn : project.titleFr;

          return (
            <Reveal key={project.id} delay={0.06 * index}>
              <Link
                href={`/work/${project.slug}`}
                data-cursor="VIEW"
                onMouseEnter={() => {
                  playTone('hover');
                  setActiveProject(project);
                }}
                onMouseLeave={() => setActiveProject(null)}
                onClick={() => playTone('nav')}
                className="group flex flex-col justify-between gap-4 border-b border-white/10 py-8 transition-colors hover:border-white/30 sm:flex-row sm:items-center"
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-mono text-xs text-zinc-600">
                    0{index + 1}
                  </span>
                  <h3 className="font-serif text-2xl font-light text-zinc-200 transition-all duration-300 group-hover:translate-x-2 group-hover:italic group-hover:text-[#f2f0eb] sm:text-4xl">
                    {title}
                  </h3>
                </div>

                <div className="flex items-center gap-6 pl-9 sm:pl-0">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-zinc-500 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#f2f0eb]">
                    →
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>

      {/* Floating cursor-following image preview (desktop) */}
      <motion.div
        style={{ x: previewX, y: previewY }}
        animate={{
          opacity: activeProject ? 1 : 0,
          scale: activeProject ? 1 : 0.92,
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed left-0 top-0 z-30 hidden h-48 w-72 overflow-hidden rounded-lg border border-white/15 bg-zinc-900 shadow-2xl md:block"
      >
        {activeProject && (
          <img
            src={activeProject.imageUrl}
            alt={
              language === 'en'
                ? activeProject.titleEn
                : activeProject.titleFr
            }
            className="h-full w-full object-cover"
          />
        )}
      </motion.div>
    </section>
  );
}
