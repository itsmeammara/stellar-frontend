import { Suspense } from 'react';
import { HomeContent } from '@/components/HomeContent';
import { getProjects } from '@/lib/api';
import type { Project } from '@/types/project';

async function HomeLoader() {
  let projects: Project[] = [];

  try {
    projects = await getProjects();
  } catch {
    projects = [];
  }

  return <HomeContent projects={projects} />;
}

export default function HomePage() {
  return (
    <Suspense fallback={<HomeContent projects={[]} />}>
      <HomeLoader />
    </Suspense>
  );
}
