import type { Project } from '../data';

export const vera: Project = {
  id: 8,
  title: 'Vera',
  description:
    'AI Engineer Intern at Vera, a free AI-powered fact-checking service built by the NGO LaReponse.Tech. I co-built Vera\'s Instagram product (tagging, posting and messaging): tagging @askvera_org in a comment triggers a RAG pipeline over 500+ fact-checking sources that returns a cited reply in under 40 seconds.',
  technologies: ['Python', 'RAG', 'LLMs', 'GCP Cloud Run', 'Instagram API', 'API Development'],
  category: 'AI / LLM Applications',
  topics: ['LLMs'],
  image: '/images/projects/project8/vera_logo.png',
  imageFit: 'contain',
  tagline: 'Tag a dubious Instagram post, get a sourced fact-check back.',
  highlights: [
    { value: '750K+', label: 'user interactions' },
    { value: '500+', label: 'fact-checking sources' },
    { value: '<40 s', label: 'to a cited reply' },
  ],
  timeframe: 'June 2026 - September 2026',
  interactive: true,
  externalLink: 'https://askvera.org',
  details: `Role: AI Engineer Intern, June 2026 - September 2026. The internship has ended.

About Vera
Vera is a free AI-powered fact-checking service built by the NGO LaReponse.Tech. It has 750,000+ user interactions in 15+ countries and is built by a 30-person team.

What I did
- Co-built Vera's Instagram product: tagging, posting and messaging.
- Tagging @askvera_org in a comment on Instagram triggers a RAG pipeline over 500+ fact-checking sources, which returns a cited reply in under 40 seconds.
- Meta API webhooks route Instagram events to Vera's Python services on GCP Cloud Run.
- Every change passed a senior engineer's review and its own per-branch test deployment before it was merged.

How I got there
The role came out of Project NoCap, my earlier Instagram fact-checking project: the head of Vera invited me to build Vera's Instagram product.`,
};
