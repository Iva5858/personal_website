import Link from 'next/link';
import type { Project } from '../../data';
import { ProjectNotes, container } from '../../blocks/ProjectNotes';
import { IdeaWall } from './IdeaWall';

export function CurationExperience({ project }: { project: Project }) {
  return (
    <article className="bg-white dark:bg-slate-950">
      <div className="-mt-20 bg-[#bfe6ea] pt-20 text-[#17323a]">
        <header className={`${container} pt-8 pb-10`}>
          <Link href="/projects" className="text-sm hover:underline">← All projects</Link>
          <h1 className="mt-5 max-w-3xl text-3xl font-medium tracking-tight sm:text-5xl">Original ideas and practical ones</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">Coming up with ideas is half of creative work. The other half is choosing which to keep. Sort the same ideas two ways and different ones come out on top.</p>
        </header>
        <div className={`${container} pb-16`}><IdeaWall /></div>
      </div>
      <ProjectNotes project={project} heading="My part in the study" note="The ideas and their scores were made up for this page, with AI-generated scores. They are not materials, ratings or results from the study." />
    </article>
  );
}
