import Link from 'next/link';
import type { Project } from '../../data';
import { DetailsProse } from '../../blocks/DetailsProse';
import { DrawADigit } from './DrawADigit';

const container = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';

export function MnistExperience({ project }: { project: Project }) {
  return (
    <article className="bg-white dark:bg-slate-950">
      <div className="-mt-20 pt-20 bg-[#0a0a0a] text-white">
        <header className={`${container} pt-8 pb-8`}>
          <Link href="/projects" className="text-sm text-neutral-300 hover:text-white">← All projects</Link>
          <h1 className="mt-5 text-3xl sm:text-5xl font-bold tracking-tight">Draw a digit. See what each neuron sees.</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-neutral-300">
            I built this neural network with nothing but matrix math. It is running in your browser, and every light and line below is a real value inside it.
          </p>
        </header>
        <div className={`${container} pb-16`}>
          <DrawADigit />
        </div>
      </div>

      <section className={`${container} py-16`}>
        <h2 className="mb-4 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">Building it from scratch</h2>
        <p className="mb-10 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>
        {project.details && <div className="max-w-3xl"><DetailsProse text={project.details} /></div>}
        {project.githubUrl && (
          <p className="mt-10 font-semibold text-indigo-600 dark:text-indigo-400">
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">Read the training code</a>
          </p>
        )}
      </section>

      <footer className={`${container} pb-20`}>
        <p className="border-t border-slate-200 dark:border-slate-800 pt-6 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {project.timeframe}. Built with {project.technologies.join(', ')}. Test digits come from the MNIST dataset.
        </p>
      </footer>
    </article>
  );
}
