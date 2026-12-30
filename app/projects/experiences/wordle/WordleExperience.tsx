import Link from 'next/link';
import type { Project } from '../../data';
import { DetailsProse } from '../../blocks/DetailsProse';
import { WordleStage } from './WordleStage';

const container = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';

export function WordleExperience({ project }: { project: Project }) {
  return (
    <article className="bg-white dark:bg-slate-950">
      <header className={`${container} pt-8 pb-6`}>
        <Link href="/projects" className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100">
          ← All projects
        </Link>
        <h1 className="mt-5 text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Hide a word from the #1 ranked Wordle bot.
        </h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          My bot is tied for first of 942 on the <a href="https://freshman.dev/wordle/leaderboard" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Wordle bot leaderboard</a>. It finds any of these 2,315 words in five guesses or fewer. Type one, or pick it off the wall, and watch the bot rule out the rest.
        </p>
      </header>

      <WordleStage />

      <section className={`${container} py-16`}>
        <h2 className="mb-4 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">Why it can&apos;t be beaten</h2>
        <p className="mb-10 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>
        {project.details && <div className="max-w-3xl"><DetailsProse text={project.details} /></div>}
        <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-indigo-600 dark:text-indigo-400">
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">Read the solver&apos;s code</a>}
          <a href="https://iva5858.github.io/wordle_optimizer/" target="_blank" rel="noopener noreferrer" className="hover:underline">Browse the full decision tree</a>
          <a href="https://freshman.dev/wordle/leaderboard" target="_blank" rel="noopener noreferrer" className="hover:underline">See the bot leaderboard</a>
        </p>
      </section>

      <footer className={`${container} pb-20`}>
        <p className="border-t border-slate-200 dark:border-slate-800 pt-6 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {project.timeframe}. Built with {project.technologies.join(', ')}. Not affiliated with The New York Times.
        </p>
      </footer>
    </article>
  );
}
