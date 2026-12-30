import Link from 'next/link';
import type { Project } from '../../data';
import { ProjectNotes, container } from '../../blocks/ProjectNotes';
import { FortySeconds } from './FortySeconds';

export function VeraExperience({ project }: { project: Project }) {
  return (
    <article className="bg-white dark:bg-slate-950">
      <div className="-mt-20 bg-[#ececec] pt-20 text-black">
        <header className={`${container} pt-8 pb-10`}>
          <Link href="/projects" className="text-sm hover:underline">← All projects</Link>
          <h1 className="mt-5 max-w-3xl text-3xl font-medium tracking-tight sm:text-5xl">A fact-check in under 40 seconds</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">I helped build the Instagram side of Vera: tag it under a post, and it answers with sources. Tag it in this simulation to see what happens while you wait.</p>
        </header>
        <div className={`${container} pb-16`}><FortySeconds /></div>
      </div>
      <ProjectNotes project={project} heading="My summer at Vera" note="The post, the reply and the length of each step are a simulation written for this page, not output from Vera."
        links={project.externalLink ? [{ href: project.externalLink, label: 'Try the real Vera' }] : []} />
    </article>
  );
}
