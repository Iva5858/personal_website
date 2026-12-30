import Link from 'next/link';
import type { Project } from '../../data';
import { ProjectNotes, container } from '../../blocks/ProjectNotes';
import { DuneWalk } from './DuneWalk';

export function McmcExperience({ project }: { project: Project }) {
  return (
    <article className="bg-white dark:bg-slate-950">
      <div className="-mt-20 bg-gradient-to-b from-[#1b1440] to-[#6b3358] pt-20 text-white">
        <header className={`${container} pt-8 pb-6`}>
          <Link href="/projects" className="text-sm text-white/80 hover:text-white">← All projects</Link>
          <h1 className="mt-5 max-w-3xl text-3xl font-medium tracking-tight sm:text-5xl">A random walk that draws a curve</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/85">Each walker takes a random step, but may refuse to go somewhere unlikely. The sand it drops slowly builds the dashed shape. How big should the steps be?</p>
        </header>
        <div className={`${container} pb-14`}><DuneWalk /></div>
      </div>
      <ProjectNotes project={project} heading="Where this comes from" note="The animation was written for this page; it is not my submitted coursework."
        links={project.externalLink ? [{ href: project.externalLink, label: 'Flight dataset' }] : []} />
    </article>
  );
}
