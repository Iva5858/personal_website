import Link from 'next/link';
import type { Project } from '../../data';
import { ProjectNotes, container } from '../../blocks/ProjectNotes';
import { ScreeningGate } from './ScreeningGate';

export function DiabetesExperience({ project }: { project: Project }) {
  return (
    <article className="bg-white dark:bg-slate-950">
      <div className="-mt-20 bg-[#dfdaf2] pt-20 text-[#211a4a]">
        <header className={`${container} pt-8 pb-10`}>
          <Link href="/projects" className="text-sm hover:underline">← All projects</Link>
          <h1 className="mt-5 max-w-3xl text-3xl font-medium tracking-tight sm:text-5xl">Finding diabetes from a phone survey</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">Here are 1,000 people, 145 of them with diabetes. A model scores everyone from survey answers alone. You decide how cautious to be, and who gets missed.</p>
        </header>
        <div className={`${container} pb-16`}><ScreeningGate /></div>
      </div>
      <ProjectNotes project={project} heading="Why I looked into this" note="The 1,000 people are made up, matched to the survey’s share of diabetics and my best model’s accuracy (AUC 0.815). This is not medical advice."
        links={project.externalLink ? [{ href: project.externalLink, label: 'Survey data (CDC)' }] : []} />
    </article>
  );
}
