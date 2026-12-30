import type { Project } from '../data';

export const ragKnowledgeBase: Project = {
  id: 13,
  title: 'Personal RAG Knowledge Base',
  shortTitle: 'Personal knowledge base',
  description:
    "I save a lot of Instagram posts and Reels and then never find them again. So I built a Telegram bot that turns them into an archive I can search by meaning. It transcribes Reels with Whisper, describes images with a vision LLM, writes structured notes with gpt-4o-mini, stores them in ChromaDB and adds them to my Obsidian vault.",
  technologies: ['Python', 'RAG', 'ChromaDB', 'OpenAI API', 'Whisper', 'Vision LLM', 'Telegram Bot', 'Docker', 'Fly.io', 'Obsidian', 'Git'],
  category: 'AI / LLM Applications',
  topics: ['LLMs'],
  image: '/images/projects/project13/cover.webp',
  imageColor: '#cfe1f7',
  tagline: "I kept losing the Instagram posts I saved, so I built a bot that finds them.",
  timeframe: 'May 2026',
  interactive: true,
  githubUrl: 'https://github.com/Iva5858/rag-knowledge-base',
  details: `How it works
- I send an Instagram link to the Telegram bot, which runs around the clock on Fly.io in a Docker container.
- Reels are transcribed with Whisper; images and carousels are described by a vision LLM.
- gpt-4o-mini turns the caption and that description into a structured note: title, concept, key takeaway, content type and tags.
- The note is embedded and stored in ChromaDB for semantic search.
- The same note is written as Markdown to an Obsidian vault, committed and pushed with Git, so it appears in Obsidian on my laptop within minutes.

Design decisions
- The embedding uses the extracted summary (title, concept, key takeaway, tags) rather than the raw caption, because captions are full of hashtags and emojis.
- Reels go through Whisper rather than a vision model, because most of their information is in the audio.
- Each post is classified by content type (tutorial, project showcase, career advice and so on), so retrieval also works for posts that are not step-by-step tutorials.
- The bot warns when a link was already saved, and tags are normalised so Obsidian does not create duplicates.`,
};
