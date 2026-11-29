import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ProjectDetailContent } from '@/components/ProjectDetailContent';
import { getProjectBySlug } from '@/lib/api';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

async function ProjectLoader({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailContent project={project} />;
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-6 py-20 font-mono text-xs uppercase tracking-widest text-zinc-500 md:px-12">
          Loading...
        </div>
      }
    >
      <ProjectLoader params={params} />
    </Suspense>
  );
}
