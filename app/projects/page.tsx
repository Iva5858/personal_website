import type { Metadata } from "next";
import { projects } from "./data";
import { withLiveViews } from "@/lib/youtube";
import { ProjectBrowser } from "@/app/components/ProjectBrowser";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Isaac Velez – AI, robotics, machine learning, and LLM portfolio. A bipedal robot that learned to walk with reinforcement learning, private synthetic data, AI fact-checking, and applied research.",
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    url: "/projects",
    title: "Projects | Isaac Velez",
    description: "Portfolio of AI, robotics, and machine learning projects by Isaac Velez.",
  },
};

export default async function Projects() {
  const projectsWithViews = await withLiveViews(projects);

  return (
    <div className="page pb-24">
      <h1 className="title pt-12 sm:pt-20">My projects</h1>
      <p className="mb-10 mt-5 max-w-2xl text-lg leading-normal text-slate-600 dark:text-slate-300">
        Some of these are research, some came out of classes, and one started as a game with my grandmother. Most have
        something you can try, so pick whichever one looks interesting.
      </p>
      <ProjectBrowser projects={projectsWithViews} />
    </div>
  );
}
