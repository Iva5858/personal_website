import Link from 'next/link';
import type { Project } from '../../data';
import { DetailsProse } from '../../blocks/DetailsProse';
import { TidyUp } from './TidyUp';

const container = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';

export function KnollingExperience({ project }: { project: Project }) {
  return (
    <article className="bg-white dark:bg-slate-950">
      <div className="-mt-20 bg-[#17403a] pt-20 text-white">
        <header className={`${container} pt-8 pb-8`}>
          <Link href="/projects" className="text-sm text-white/80 hover:text-white">← All projects</Link>
          <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">Teaching a robot to tidy LEGO bricks</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/85">
            My research model learned what “tidy” means from examples, with no rules about what goes where. These are recordings of it at work: make a mess, then watch it tidy.
          </p>
        </header>
        <div className={`${container} pb-16`}><TidyUp /></div>
      </div>

      <section className={`${container} py-16`}>
        <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">The research</h2>
        <p className="mb-10 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>
        {project.details && <div className="max-w-3xl"><DetailsProse text={project.details} /></div>}
        <h3 className="mt-8 mb-2 font-bold text-slate-900 dark:text-slate-100">About these recordings</h3>
        <p className="max-w-3xl leading-relaxed text-slate-600 dark:text-slate-400">
          The model placed every brick in advance and the page plays that back. No recording was left out. The piles are random and flat, with no camera or robot involved, and a clean-up step straightened the bricks and separated any that overlapped.
        </p>
      </section>

      <footer className={`${container} pb-20`}>
        <p className="border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
          {project.timeframe}. Built with {project.technologies.join(', ')}. LEGO is a trademark of the LEGO Group, which is not involved in this project.
        </p>
      </footer>
    </article>
  );
}
