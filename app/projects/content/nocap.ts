import type { Project } from '../data';

export const nocap: Project = {
  id: 5,
  title: 'Project NoCap: AI-Powered Fact-Checking for Instagram',
  description:
    'An AI-powered fact-checking assistant for Instagram, which I built as technical co-founder, that helped users quickly assess the credibility of posts and reels. By forwarding content to the @project_nocap account, users received an automated analysis that highlighted potential misinformation, bias, and links to more reliable sources. The project has ended; it led to my role at Vera, whose head invited me to build Vera\'s Instagram product.',
  technologies: ['Python', 'LLMs', 'Multi-Agent Systems', 'CrewAI', 'Prompt Engineering', 'API Development'],
  category: 'LLMs & Prompt Engineering',
  topics: ['LLMs'],
  image: '/images/projects/project5/nocap_logo.png',
  imageFit: 'contain',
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
