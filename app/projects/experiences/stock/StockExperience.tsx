import Link from 'next/link';
import type { Project } from '../../data';
import { ProjectNotes, container } from '../../blocks/ProjectNotes';
import { SkillOrLuck } from './SkillOrLuck';
import { PaperStrip } from './PaperStrip';

export function StockExperience({ project }: { project: Project }) {
  return (
    <article className="bg-white dark:bg-slate-950">
      <div className="-mt-20 bg-[#ffd8bd] pt-20 text-[#1d1a16]">
        <header className={`${container} pt-8 pb-10`}>
          <Link href="/projects" className="text-sm hover:underline">← All projects</Link>
          <h1 className="mt-5 max-w-4xl text-3xl font-medium tracking-tight sm:text-5xl">Is a trading strategy good, or just lucky?</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">Try enough strategies and one will look brilliant by accident. See it happen with coin flips, then with the 215 I tested.</p>
        </header>
        <div className={`${container} pb-16`}><SkillOrLuck /></div>
      </div>
      <ProjectNotes project={project} heading="What I wanted to know" note="Backtests and simulated trading only. Nothing here is investment advice."
        links={project.githubUrl ? [{ href: project.githubUrl, label: 'See the code on GitHub' }] : []}>
        <PaperStrip />
      </ProjectNotes>
    </article>
  );
}
