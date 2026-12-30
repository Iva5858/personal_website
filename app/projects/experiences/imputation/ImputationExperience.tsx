import Link from 'next/link';
import type { Project } from '../../data';
import { ProjectNotes, container } from '../../blocks/ProjectNotes';
import { NoiseField } from './NoiseField';

export function ImputationExperience({ project }: { project: Project }) {
  return (
    <article className="bg-white dark:bg-slate-950">
      <div className="-mt-20 bg-[#141414] pt-20 text-white">
        <header className={`${container} pt-8 pb-10`}>
          <Link href="/projects" className="text-sm text-neutral-300 hover:text-white">← All projects</Link>
          <h1 className="mt-5 max-w-3xl text-3xl font-medium tracking-tight sm:text-5xl">Hiding one person in the data</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-neutral-300">My project is built on differential privacy: add enough random noise and nobody can tell whether you were in the data. The cost is accuracy.</p>
        </header>
        <div className={`${container} pb-16`}><NoiseField /></div>
      </div>
      <ProjectNotes project={project} heading="What my team is doing" note="The chart illustrates differential privacy in general. It uses made-up numbers and shows nothing from the project." />
    </article>
  );
}
