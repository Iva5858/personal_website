import Link from 'next/link';
import type { Project } from '../../data';
import { ProjectNotes, container } from '../../blocks/ProjectNotes';
import { NoteMap } from './NoteMap';

export function NotesExperience({ project }: { project: Project }) {
  return (
    <article className="bg-white dark:bg-slate-950">
      <div className="-mt-20 bg-[#cfe1f7] pt-20 text-[#14284b]">
        <header className={`${container} pt-8 pb-8`}>
          <Link href="/projects" className="text-sm hover:underline">← All projects</Link>
          <h1 className="mt-5 max-w-3xl text-3xl font-medium tracking-tight sm:text-5xl">Searching saved posts by meaning</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">Each star is a note, placed near others that mean something similar. Ask a question to find the closest ones, then see what happens when the bot skips the step that cleans up captions.</p>
        </header>
        <div className={`${container} pb-16`}><NoteMap /></div>
      </div>
      <ProjectNotes project={project} heading="Why I built it" note="The 25 notes and their captions are invented, and the captions are deliberately empty of content. Positions come from a small open embedding model; the bot uses OpenAI’s."
        links={project.githubUrl ? [{ href: project.githubUrl, label: 'See the code on GitHub' }] : []} />
    </article>
  );
}
