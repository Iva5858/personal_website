import Link from 'next/link';
import type { Project } from '../../data';
import { ChapteredVideo } from '../../blocks/ChapteredVideo';
import { DetailsProse } from '../../blocks/DetailsProse';
import { formatViews } from '@/lib/format';
import { PaceTrack } from './PaceTrack';

const container = 'max-w-5xl mx-auto px-4 sm:px-6 lg:px-8';
const h2 = 'text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100';

export function JuanExperience({ project }: { project: Project }) {
  const { youtube, youtubePlaylist, video, details, githubUrl } = project;

  return (
    <article className="bg-white dark:bg-slate-950">
      <header className={`${container} pt-10 pb-16`}>
        <Link href="/projects" className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100">
          ← All projects
        </Link>
        <h1 className="mt-6 text-4xl sm:text-6xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Juan, an open-source bipedal robot that learned to walk
        </h1>
        <p className="mt-5 mb-8 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>

        {youtube && (
          <>
            <ChapteredVideo video={youtube} poster="/images/projects/project9/youtube_thumb.jpg" />
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-600 dark:text-slate-400">
              <p>
                <strong className="text-2xl text-slate-900 dark:text-slate-100 tabular-nums">{formatViews(youtube.views)}</strong> views on YouTube
              </p>
              <a href={`https://www.youtube.com/watch?v=${youtube.id}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                Watch on YouTube
              </a>
              {githubUrl && (
                <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                  Build your own from the GitHub files
                </a>
              )}
            </div>
          </>
        )}
      </header>

      <section className="bg-slate-50 dark:bg-slate-900/50 py-16">
        <div className={container}>
          <h2 className={h2}>How fast he walks</h2>
          <p className="mt-3 mb-8 max-w-2xl text-slate-600 dark:text-slate-400">
            Two meters in real time, at the speeds I measured on the real robot.
          </p>
          <PaceTrack />
        </div>
      </section>

      <section className={`${container} py-16 grid lg:grid-cols-2 gap-12 items-start`}>
        <div>
          <h2 className={`${h2} mb-8`}>How it works</h2>
          {details && <DetailsProse text={details} />}
        </div>
        {video && (
          <figure className="lg:sticky lg:top-28">
            <video src={video} className="w-full rounded-xl" autoPlay loop muted playsInline controls aria-label="Juan walking across a lab table next to a tape measure" />
            <figcaption className="mt-3 text-sm text-slate-500 dark:text-slate-400">Walking on the real robot, with a tape measure for scale.</figcaption>
          </figure>
        )}
      </section>

      {youtubePlaylist && (
        <section className={`${container} pb-16`}>
          <h2 className={h2}>What he practiced in simulation</h2>
          <p className="mt-3 mb-6 text-slate-600 dark:text-slate-400">Shoves, ice, slats, ramps, dancing and getting back up.</p>
          <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/videoseries?list=${youtubePlaylist}&rel=0`}
              title="Juan in simulation"
              className="absolute inset-0 w-full h-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>
      )}

      <footer className={`${container} pb-20`}>
        <p className="border-t border-slate-200 dark:border-slate-800 pt-6 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {project.timeframe}. Built with {project.technologies.join(', ')}.
        </p>
      </footer>
    </article>
  );
}
