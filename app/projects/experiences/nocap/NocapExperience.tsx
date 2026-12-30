import Link from 'next/link';
import type { Project } from '../../data';
import { ProjectNotes, container } from '../../blocks/ProjectNotes';
import { ShareAReel } from './ShareAReel';

export function NocapExperience({ project }: { project: Project }) {
  return (
    <article className="bg-white dark:bg-slate-950">
      <div className="-mt-20 bg-[#2f3154] pt-20 text-white">
        <header className={`${container} pt-8 pb-10`}>
          <Link href="/projects" className="text-sm text-white/80 hover:text-white">← All projects</Link>
          <h1 className="mt-5 max-w-3xl text-3xl font-medium tracking-tight sm:text-5xl">Send a reel to NoCap</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/85">People shared a reel with our Instagram account and got a fact-check back in the chat. Let me show you what happened in between.</p>
        </header>
        <div className={`${container} pb-16`}><ShareAReel /></div>
      </div>
      <ProjectNotes project={project} heading="What NoCap was" note="This is a replay written for this page, not live output from NoCap. The clip is my own robot, Juan. The misleading text, the voice-over and the account name are made up. The 25 frames are the ones NoCap’s sampling rule picks from the clip."
        links={project.externalLink ? [{ href: project.externalLink, label: 'Project NoCap landing page' }] : []} />
    </article>
  );
}
