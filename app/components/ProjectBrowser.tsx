'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import type { Project, Topic } from '@/app/projects/data';
import { ProjectsGrid } from './ProjectsGrid';

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const haystack = (p: Project) => plain([p.title, p.description, p.category, p.timeframe, ...p.topics, ...p.technologies, p.details ?? ''].join(' '));

/** Search box and topic buttons above the project grid. Every word typed has to appear somewhere in the project. */
export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<Topic | null>(null);

  const words = plain(query).split(/\s+/).filter(Boolean);
  const found = projects.filter((p) => { const text = haystack(p); return words.every((w) => text.includes(w)); });
  const shown = topic ? found.filter((p) => p.topics.includes(topic)) : found;
  const topics = [...new Set(projects.flatMap((p) => p.topics))];
  const clear = () => { setQuery(''); setTopic(null); };

  const tab = (label: string, value: Topic | null) => (
    <button key={label} type="button" aria-pressed={topic === value} onClick={() => setTopic(value)}
      className={`relative cursor-pointer py-3 text-sm whitespace-nowrap transition-colors ${topic === value
        ? 'font-semibold text-slate-900 dark:text-slate-100'
        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'}`}>
      {label}
      {topic === value && <motion.span layoutId="topic-line" transition={{ type: 'spring', stiffness: 500, damping: 40 }} className="absolute inset-x-0 -bottom-px h-0.5 bg-slate-900 dark:bg-slate-100" />}
    </button>
  );

  return (
    <div>
      <div role="search" className="mb-10 flex flex-col-reverse gap-x-8 border-b border-slate-200 dark:border-slate-800 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-x-6">
          {tab('All', null)}
          {topics.map((t) => tab(t, t))}
        </div>
        <label className="flex items-center gap-2.5 text-slate-500 focus-within:text-slate-900 dark:text-slate-400 dark:focus-within:text-slate-100">
          <svg width="16" height="16" className="shrink-0" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" />
          </svg>
          <span className="sr-only">Search projects</span>
          <input id="project-search" type="text" enterKeyHint="search" value={query} autoComplete="off" spellCheck={false} placeholder="Search"
            onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') setQuery(''); }}
            className="w-full bg-transparent py-3 text-base text-slate-900 outline-none placeholder:text-slate-500 dark:text-slate-100 dark:placeholder:text-slate-400 md:w-40 md:text-sm" />
          <button type="button" onClick={() => setQuery('')} aria-label="Clear the search" className={`cursor-pointer p-1.5 hover:text-slate-900 dark:hover:text-slate-100 ${query ? '' : 'invisible'}`}>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </label>
      </div>
      <p role="status" className="sr-only">{shown.length} of {projects.length} projects shown</p>
      {shown.length > 0 ? <ProjectsGrid projects={shown} /> : (
        <p className="py-16 text-center text-slate-600 dark:text-slate-400">
          No projects match.{' '}
          <button type="button" onClick={clear} className="cursor-pointer font-semibold text-slate-900 underline underline-offset-4 dark:text-slate-100">Show all projects</button>
        </p>
      )}
    </div>
  );
}
