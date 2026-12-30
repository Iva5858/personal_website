import type { Project } from '../data';

export const creativeCuration: Project = {
  id: 7,
  title: 'Creativity with AI: Generating Ideas and Choosing Them (research)',
  shortTitle: 'Creativity with AI',
  description:
    "I'm a research assistant and co-author on this study. We ask where original ideas come from when people brainstorm with an AI, and whether an AI can help them choose the best ones. I built the pipeline that generated the study's hosted-API LLM judge ratings. The full paper is coming.",
  technologies: ['Python', 'LLM APIs', 'Open-Source LLMs', 'LLM-as-Judge Evaluation', 'Spearman Correlation', 'Statistical Analysis'],
  category: 'Research',
  topics: ['LLMs', 'Research'],
  image: '/images/projects/project7/cover.webp',
  imageColor: '#bfe6ea',
  tagline: "I'm part of a study on where original ideas come from when people brainstorm with an AI.",
  timeframe: 'June 2026 - Present',
  current: true,
  interactive: true,
  details: `The questions
- When people come up with ideas alongside an AI, where do the original ones come from?
- Do people pick the original ideas once they have them?
- Can an LLM judge originality well enough to help them choose?

My contribution
- Built the pipeline that generated the hosted-API LLM judge ratings used in the study.
- Analyzed Spearman correlations between LLM ratings and human ratings, for both hosted and open models.

The paper
The full paper is coming. It has 15 authors and is led by researchers at Stony Brook University and Forward College.

Want to know more?
I keep the method and results off this page until the paper is out, but I am happy to talk about my part in more depth. Reach me through the contact page.`,
};
