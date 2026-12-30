import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/app/projects/data';
import { formatViews } from '@/lib/format';

function Highlights({ items }: { items: Project['highlights'] }) {
  if (!items) return null;
  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-3">
      {items.map(({ value, label }) => (
        <div key={label} className="flex flex-col-reverse">
          <dt className="text-sm text-slate-500 dark:text-slate-400">{label}</dt>
          <dd className="text-xl font-bold tabular-nums text-slate-900 dark:text-slate-100">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Home page showcase: the first project large, the rest side by side. Chosen by featuredProjectIds in data.ts. */
export function FeaturedProjects({ projects }: { projects: Project[] }) {
  const [lead, ...rest] = projects;
  if (!lead) return null;

  return (
    <div className="space-y-14">
      <Link href={`/projects/${lead.id}`} className="group block">
        <div className="relative aspect-video sm:aspect-[2/1] rounded-2xl overflow-hidden bg-slate-900">
          {lead.image && (
            <Image src={lead.image} alt="" fill sizes="(min-width: 1024px) 960px, 100vw" className="object-cover object-[50%_65%] transition-transform duration-700 group-hover:scale-[1.03]" />
          )}
          {lead.youtube && (
            <span className="absolute left-4 bottom-4 flex items-center gap-2 rounded-lg bg-slate-950/85 px-3.5 py-2 text-sm font-bold text-white">
              <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M5 3.5v13l11-6.5z" />
              </svg>
              {formatViews(lead.youtube.views)} views on YouTube
            </span>
          )}
        </div>
        <div className="mt-6 grid md:grid-cols-[1fr_auto] gap-6 items-end">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{lead.title}</p>
            <h3 className="max-w-xl text-2xl sm:text-3xl font-bold leading-tight text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {lead.tagline ?? lead.title}
            </h3>
          </div>
          <Highlights items={lead.highlights} />
        </div>
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        {rest.map((p) => (
          <Link key={p.id} href={`/projects/${p.id}`} className="group block border-t border-slate-300 dark:border-slate-700 pt-6">
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{p.title}</p>
            <h3 className="text-xl font-bold leading-snug mb-5 text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {p.tagline ?? p.title}
            </h3>
            <Highlights items={p.highlights} />
            <p className="mt-5 font-semibold text-indigo-600 dark:text-indigo-400 group-hover:underline">See the project</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
