import type { Project } from '@/types/project';

function getApiUrl(): string {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    throw new Error('NEXT_PUBLIC_API_URL is not configured');
  }
  return apiUrl.replace(/\/$/, '');
}

export async function getProjects(): Promise<Project[]> {
  const response = await fetch(`${getApiUrl()}/projects`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch projects (${response.status})`);
  }

  return response.json();
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const response = await fetch(
    `${getApiUrl()}/projects/${encodeURIComponent(slug)}`,
    {
      cache: 'no-store',
    },
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch project "${slug}" (${response.status})`);
  }

  return response.json();
}
