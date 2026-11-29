import { Suspense } from 'react';
import { WorkContent } from '@/components/WorkContent';
import { getProjects } from '@/lib/api';
import type { Project } from '@/types/project';

async function ProjectsLoader() {
  let projects: Project[] = [];
  let hasError = false;

  try {
    projects = await getProjects();
  } catch {
    hasError = true;
  }

  return <WorkContent projects={projects} hasError={hasError} />;
}

export default function WorkPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-6 py-20 font-mono text-xs uppercase tracking-widest text-zinc-500 md:px-12">
          Loading...
        </div>
      }
    >
      <ProjectsLoader />
    </Suspense>
  );
}
