import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectById, projects } from "../data";
import { ProjectNotes, container } from "../blocks/ProjectNotes";
import { experiences } from "../experiences";
import { withLiveViews } from "@/lib/youtube";

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ id: project.id.toString() }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(parseInt(id, 10));
  if (!project) return { title: "Project" };
  const shortDesc = project.description.length > 160
    ? project.description.slice(0, 157) + "..."
    : project.description;
  return {
    title: project.title,
    description: shortDesc,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      type: "article",
      url: `/projects/${project.id}`,
      title: `${project.title} | Isaac Velez`,
      description: shortDesc,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Isaac Velez`,
      description: shortDesc,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const project = getProjectById(parseInt(id, 10));
  if (!project) notFound();

  // Projects with their own page design; the layout below is the fallback.
  const Experience = experiences[project.id];
  if (Experience) {
    const [liveProject] = await withLiveViews([project]);
    return <Experience project={liveProject} />;
  }

  const links = [
    ...(project.externalLink ? [{ href: project.externalLink, label: "Visit the website" }] : []),
    ...(project.githubUrl ? [{ href: project.githubUrl, label: "Code on GitHub" }] : []),
  ];

  return (
    <div className="bg-white dark:bg-slate-950">
      <section className={`${container} pt-8`}>
        <Link href="/projects" className="text-sm hover:underline">← All projects</Link>
        <h1 className="mt-5 max-w-4xl text-3xl font-medium tracking-tight sm:text-5xl">{project.title}</h1>
        {project.video && <Clip src={project.video} label={`${project.title}, video`} className="mt-10" />}
        {project.demoUrl && <p className="mt-8 text-lg"><Link href={project.demoUrl} className="link">Open the demo</Link></p>}
      </section>

      <ProjectNotes project={project} heading="About the project" links={links}>
        {project.youtubePlaylist && (
          <div className="mb-12">
            <h3 className="mb-4 text-xl font-medium">{project.galleryTitle ?? "More videos"}</h3>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/videoseries?list=${project.youtubePlaylist}&rel=0`}
              title={`${project.title}: ${project.galleryTitle ?? "videos"}`}
              className="aspect-video w-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        )}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mb-12">
            <h3 className="mb-4 text-xl font-medium">{project.galleryTitle ?? "More videos"}</h3>
            <div className="grid gap-6 sm:grid-cols-2">
              {project.gallery.map((clip) => (
                <figure key={clip.src}>
                  <Clip src={clip.src} label={clip.caption} />
                  <figcaption className="mt-2 text-sm text-slate-600 dark:text-slate-400">{clip.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </ProjectNotes>
    </div>
  );
}

function Clip({ src, label, className = "" }: { src: string; label: string; className?: string }) {
  return src.endsWith(".gif") ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={label} loading="lazy" className={`h-auto w-full ${className}`} />
  ) : (
    <video src={src} aria-label={label} className={`h-auto w-full ${className}`} autoPlay loop muted playsInline controls preload="metadata" />
  );
}
