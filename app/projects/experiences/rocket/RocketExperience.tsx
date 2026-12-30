import Link from 'next/link';
import type { Project } from '../../data';
import { ProjectNotes, container } from '../../blocks/ProjectNotes';
import { LoseGps } from './LoseGps';

export function RocketExperience({ project }: { project: Project }) {
  return (
    <article className="bg-white dark:bg-slate-950">
      <div className="-mt-20 bg-gradient-to-b from-[#0d1730] to-[#274a8a] pt-20 text-white">
        <header className={`${container} pt-8 pb-8`}>
          <Link href="/projects" className="text-sm text-white/80 hover:text-white">← All projects</Link>
          <h1 className="mt-5 max-w-3xl text-3xl font-medium tracking-tight sm:text-5xl">How a rocket knows where it is</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/85">This is the problem I work on for a student rocket. Motion sensors are fast but drift. GPS is steady but slow, and can drop out. A Kalman filter combines them. Launch, then cut the GPS.</p>
        </header>
        <div className={`${container} pb-16`}><LoseGps /></div>
      </div>
      <ProjectNotes project={project} heading="What I work on" note="The flight is made up and its filter is a simplified one written for this page. Neither is the team’s firmware or data." />
    </article>
  );
}
