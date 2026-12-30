import type { ReactNode } from 'react';
import type { Project } from '../data';
import { DetailsProse } from './DetailsProse';

export const container = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';

/** The written half of a custom project page: what it is, details, links and the closing line. */
export function ProjectNotes({ project, heading, links = [], note, children }: {
  project: Project;
  heading: string;
  links?: { href: string; label: string }[];
  /** what the interactive part is and is not, in one or two sentences */
  note?: string;
  children?: ReactNode;
}) {
  return (
    <>
      <section className={`${container} py-16`}>
        <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">{heading}</h2>
        <p className="mb-10 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>
        {children}
        {project.details && <div className="max-w-3xl"><DetailsProse text={project.details} /></div>}
        {links.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-semibold text-indigo-600 dark:text-indigo-400">
            {links.map((l) => <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{l.label}</a></li>)}
          </ul>
        )}
      </section>
      <footer className={`${container} pb-20`}>
        <p className="border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
          {note && `${note} `}{project.timeframe}. Built with {project.technologies.join(', ')}.
        </p>
      </footer>
    </>
  );
}
