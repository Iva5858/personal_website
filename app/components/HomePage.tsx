import Link from 'next/link';
import type { Project } from '@/app/projects/data';
import { history } from '@/lib/history';
import { personSchema } from '@/lib/person';
import { LabClip } from './LabClip';
import { ProjectTile } from './ProjectTiles';

const profilePageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: personSchema,
};

const elsewhere = [
  { label: 'My résumé', href: '/resume' },
  { label: 'GitHub', href: 'https://github.com/Iva5858' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/isaac-velez' },
];

const h2 = 'text-2xl font-medium tracking-tight sm:text-3xl';

export function HomePage({ featured }: { featured: Project[] }) {
  const [lead, ...rest] = featured;

  return (
    <div className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }} />

      <div className="grid gap-x-6 gap-y-6 pt-12 sm:pt-20 lg:grid-cols-12 lg:items-end">
        <h1 className="title lg:col-span-8">Hi, I&apos;m Isaac Velez.<br />Let me show you around.</h1>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="max-w-xl text-lg leading-normal text-slate-600 dark:text-slate-300">
            I build robots and machine learning systems, and I&apos;m doing an MS in AI at Columbia. I&apos;m looking for
            an internship for Summer 2027.
          </p>
          <ul className="links mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {elsewhere.map(({ label, href }) => (
              <li key={href}><a href={href} {...(href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>{label}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <section aria-label="Juan" className="pt-12 sm:pt-16">
        {lead && <ProjectTile project={lead} media={<LabClip />} />}
      </section>

      <section className="pt-24 sm:pt-32">
        <h2 className={h2}>Two more I&apos;d show you first</h2>
        <div className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2">
          {rest.map((p) => <ProjectTile key={p.id} project={p} heading="h3" />)}
        </div>
        <p className="mt-12"><Link href="/projects" className="link">See all my projects</Link></p>
      </section>

      <section className="pt-24 sm:pt-32">
        <h2 className={h2}>Where I&apos;ve been</h2>
        <ol className="mt-8">
          {history.map(({ city, country, years, story, work }) => (
            <li key={city} className="grid gap-x-6 gap-y-8 border-t border-slate-200 py-10 dark:border-slate-800 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h3 className="text-xl font-medium">{city}, {country}</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{years}</p>
                <p className="mt-3 max-w-md text-slate-600 dark:text-slate-300">{story}</p>
              </div>
              <ul className="space-y-7 lg:col-span-7 lg:col-start-6">
                {work.map(({ name, role, dates, what, href }) => (
                  <li key={name}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                      <h4 className="font-medium">{href ? <Link href={href} className="link">{name}</Link> : name}</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{dates}</p>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{role}</p>
                    <p className="mt-1.5 max-w-xl text-slate-600 dark:text-slate-300">{what}</p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-x-6 gap-y-6 py-20 sm:py-28 lg:grid-cols-12">
        <h2 className={`${h2} lg:col-span-4`}>A bit about me</h2>
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300 lg:col-span-7 lg:col-start-6">
          <p>
            I&apos;ve always loved planes and rockets, and I can tell you any fact about them. Robots came a bit later: I
            was 12 or 13 when I watched Boston Dynamics&apos; Atlas, and I&apos;ve been fascinated by things that move on
            their own ever since.
          </p>
          <p>
            I used to compete in archery. In 2020 I won six medals and came third at the Juegos Departamentales de
            Antioquia, the regional games back home. I don&apos;t compete anymore, but I still follow the sport.
          </p>
          <p>
            I also solve Rubik&apos;s cubes, from 2x2 to 7x7, and most of the odd-shaped ones. My best time on the 3x3 is 9
            seconds, and I average 13. I&apos;ve played the piano since I was 4, and I taught myself the guitar.
          </p>
          <p>
            I lose to my grandmother at Wordle a lot. <Link href="/projects/1" className="link text-foreground">My bot</Link>{' '}
            doesn&apos;t: it wins a lot, and every time she calls me to ask why it chose what it chose, and we talk about it.
          </p>
          <p>
            If you want to talk about any of this, <Link href="/contact" className="link text-foreground">write to me</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
