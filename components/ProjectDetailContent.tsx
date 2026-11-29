'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { Reveal } from '@/components/Reveal';
import { WaveText } from '@/components/WaveText';
import type { Project } from '@/types/project';

interface ProjectDetailContentProps {
  project: Project;
}

export function ProjectDetailContent({ project }: ProjectDetailContentProps) {
  const heroRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-28, 28]);

  return (
    <article className="bg-white pb-24 pt-28 text-[#111111] md:pt-36">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <Reveal delay={0.04}>
          <Link
            href="/work"
            className="inline-flex items-center font-mono text-xs uppercase tracking-[0.22em] text-zinc-500 transition-colors hover:text-[#0022FF]"
          >
            ← Back to Properties
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 max-w-4xl">
            <span className="inline-block rounded-full border border-[#0022FF]/25 bg-[#0022FF]/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0022FF]">
              {project.category}
            </span>
            <h1 className="mt-5 font-serif text-4xl font-light leading-[1.06] tracking-tight text-[#111111] sm:text-6xl md:text-7xl">
              <WaveText text={project.titleEn} delay={0.05} />
            </h1>
          </div>
        </Reveal>
      </div>

      {/* Full-bleed Hero Image with subtle scroll parallax */}
      <div
        ref={heroRef}
        className="group mt-14 w-full overflow-hidden border-y border-black/10 bg-zinc-100"
      >
        <motion.div
          style={{ y: imageY }}
          className="relative aspect-[16/9] max-h-[75vh] w-full scale-110"
        >
          <Image
            src={project.imageUrl}
            alt={project.titleEn}
            fill
            priority
            sizes="100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </motion.div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-10 border-t border-black/10 pt-10 md:grid-cols-3"
        >
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#0022FF]">
                Category
              </p>
              <p className="mt-1 text-sm font-medium text-[#111111]">
                {project.category}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#0022FF]">
                Added
              </p>
              <p className="mt-1 text-sm text-zinc-600">
                {new Date(project.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>

          <p className="font-serif text-2xl font-light leading-relaxed text-[#111111] md:col-span-2 sm:text-3xl">
            {project.descriptionEn}
          </p>
        </motion.div>
      </div>
    </article>
  );
}
