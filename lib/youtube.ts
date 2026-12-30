import type { Project } from '@/app/projects/data';

const REFRESH_SECONDS = 6 * 60 * 60;

/**
 * Returns the projects with current YouTube view counts.
 * Needs YOUTUBE_API_KEY (YouTube Data API v3). Without it, or if the request
 * fails, each project keeps the count stored in data.ts.
 */
export async function withLiveViews(projects: Project[]): Promise<Project[]> {
  const key = process.env.YOUTUBE_API_KEY;
  const ids = projects.flatMap((p) => p.youtube?.id ?? []);
  if (!key || ids.length === 0) return projects;

  try {
    const url = `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${ids.join(',')}&key=${key}`;
    const res = await fetch(url, { next: { revalidate: REFRESH_SECONDS }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) throw new Error(`YouTube API responded ${res.status}`);
    const data: { items?: { id: string; statistics?: { viewCount?: string } }[] } = await res.json();
    const views = new Map(data.items?.map((v) => [v.id, Number(v.statistics?.viewCount)]));

    return projects.map((p) => {
      const live = p.youtube && views.get(p.youtube.id);
      return p.youtube && live ? { ...p, youtube: { ...p.youtube, views: live } } : p;
    });
  } catch (error) {
    console.error('YouTube view counts unavailable, using stored counts:', error instanceof Error ? error.message : error);
    return projects;
  }
}
