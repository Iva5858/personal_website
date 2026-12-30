import type { Project } from '../data';

export const ragKnowledgeBase: Project = {
  id: 13,
  title: 'Personal RAG Knowledge Base',
  description:
    'A solo project: a Telegram bot, running on Fly.io in Docker, that turns the Instagram posts and Reels I save into a searchable archive. It transcribes Reels with Whisper, describes images with a vision LLM, extracts structured notes with gpt-4o-mini, stores them in ChromaDB for semantic search, and writes them to an Obsidian vault synced through Git.',
  technologies: ['Python', 'RAG', 'ChromaDB', 'OpenAI API', 'Whisper', 'Vision LLM', 'Telegram Bot', 'Docker', 'Fly.io', 'Obsidian', 'Git'],
  category: 'AI / LLM Applications',
  topics: ['LLMs'],
  image: '/images/projects/project13/library.webp',
  timeframe: 'May 2026',
  interactive: true,
  githubUrl: 'https://github.com/Iva5858/rag-knowledge-base',
  details: `I save a lot of Instagram posts and Reels and then never find them again. This bot turns them into an archive I can search by meaning.

How it works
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
