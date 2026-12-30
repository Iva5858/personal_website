import type { Project } from '../data';

export const nocap: Project = {
  id: 5,
  title: 'Project NoCap: AI-Powered Fact-Checking for Instagram',
  shortTitle: 'Project NoCap',
  description:
    "I was the technical co-founder of NoCap, an AI fact-checker for Instagram. You forwarded a post or reel to @project_nocap and got back an analysis of possible misinformation and bias, with links to more reliable sources. The project has ended, but it led to my internship at Vera: the head of Vera invited me to build its Instagram product.",
  technologies: ['Python', 'LLMs', 'Multi-Agent Systems', 'CrewAI', 'Prompt Engineering', 'API Development'],
  category: 'LLMs & Prompt Engineering',
  topics: ['LLMs'],
  image: '/images/projects/project5/cover.webp',
  tagline: "I co-founded this one. You sent it a reel and got a fact-check back.",
  timeframe: 'September 2024 - June 2025',
  interactive: true,
  externalLink: 'https://projectnocap.org', // public landing page
  details: `Role: technical co-founder, September 2024 - June 2025. The project has ended.

The problem
- Misinformation spreads quickly on social media, and most people will not leave the app to check a claim. NoCap made checking as easy as sharing a post.

How it worked
- People shared a post or reel with the @project_nocap account on Instagram.
- The backend fetched the content and its caption, transcribed the audio and described the video frames.
- An LLM pipeline extracted the claim, gathered evidence, checked the reasoning and wrote an explanation, as separate stages.
- The reply flagged red flags, misleading framing, bias and emotional manipulation in plain language, and pointed to more trustworthy sources.

What came next
- The head of Vera invited me to build Vera's Instagram product, which became my AI Engineer Intern role there.`,
};
