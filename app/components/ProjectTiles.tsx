import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Project } from '@/app/projects/data';
import { formatViews } from '@/lib/format';

const pairs = [['lg:col-span-7', 'lg:col-span-5'], ['lg:col-span-5', 'lg:col-span-7']];
const three = ['lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4'];

/** Column widths for any number of tiles: rows of two uneven tiles and rows of three take turns, and nothing is left alone. */
function widths(count: number) {
  const out: string[] = [];
  for (let row = 0; out.length < count; row++) {
    const left = count - out.length;
    if (left === 1) out.push('lg:col-span-7');
    else if (left === 2 || left === 4 || (row % 2 === 0 && left !== 3)) out.push(...pairs[(row >> 1) % 2]);
    else out.push(...three);
  }
  return out;
}

export function ProjectTile({ project: p, className = '', media, priority, heading: Heading = 'h2' }: {
  project: Project; className?: string; priority?: boolean;
  heading?: 'h2' | 'h3';
  media?: ReactNode; // shown in place of the project's image
}) {
  return (
    <article className={`group relative ${className}`}>
      {media ?? (
        <div className="relative h-64 overflow-hidden rounded-md bg-slate-100 dark:bg-slate-800 sm:h-80" style={{ backgroundColor: p.imageColor }}>
          {p.image && (
            <Image src={p.image} alt="" fill priority={priority} sizes="(min-width: 1024px) 55vw, 100vw"
              className={`transition-transform duration-500 ease-out group-hover:scale-[1.02] ${p.imageColor ? 'object-contain p-6' : 'object-cover'}`} />
          )}
          {/* keeps dark covers visible on the dark background */}
          <span className="absolute inset-0 hidden rounded-md border border-white/10 dark:block" />
        </div>
      )}
      <Heading className="mt-4 text-lg font-medium leading-tight">
        {/* the link covers the whole tile */}
        <Link href={`/projects/${p.id}`} className="after:absolute after:inset-0">{p.shortTitle}</Link>
      </Heading>
      <p className="mt-1 max-w-lg text-balance leading-snug text-slate-600 dark:text-slate-400">{p.tagline}</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {p.timeframe.replace(' - ', ' to ').replace('Present', 'now')}
        {p.youtube && <>. {formatViews(p.youtube.views)} views on YouTube</>}
      </p>
    </article>
  );
}

export function ProjectTiles({ projects }: { projects: Project[] }) {
  const cols = widths(projects.length);
  return (
    <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
      {projects.map((p, i) => <ProjectTile key={p.id} project={p} className={cols[i]} priority={i < 2} />)}
    </div>
  );
}
