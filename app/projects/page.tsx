import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "./data";
import { withLiveViews } from "@/lib/youtube";
import { AnimateIn } from "@/app/components/AnimateIn";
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
    <div className="min-h-screen bg-white dark:bg-slate-950">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="-mt-20 pt-20 relative pb-16 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800/60">
        <div className="absolute inset-0 dot-grid pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 text-center">
          <AnimateIn>
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 mb-3 block">
              Portfolio
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mb-5 text-slate-900 dark:text-slate-100">
              My Projects
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Robotics, machine learning, and AI projects built across my studies, research and internships
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* ── Projects Grid ────────────────────────────────── */}
      <section className="py-12 bg-white dark:bg-slate-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectBrowser projects={projectsWithViews} />
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <AnimateIn>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-slate-900 dark:text-slate-100">
              Interested in collaborating?
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
              I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold transition-colors duration-200 shadow-lg shadow-indigo-500/20 cursor-pointer"
            >
              Get In Touch
            </Link>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
