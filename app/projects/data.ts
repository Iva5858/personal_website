import { juan } from './content/juan';
import { privateImputation } from './content/private-imputation';
import { knolling } from './content/knolling';
import { rocketFlightComputer } from './content/rocket-flight-computer';
import { ragKnowledgeBase } from './content/rag-knowledge-base';
import { vera } from './content/vera';
import { creativeCuration } from './content/creative-curation';
import { stockModels } from './content/stock-models';
import { nocap } from './content/nocap';
import { diabetesMl } from './content/diabetes-ml';
import { wordle } from './content/wordle';
import { mnist } from './content/mnist';
import { mcmcFlights } from './content/mcmc-flights';

export interface YouTubeVideo {
  id: string;
  title: string;
  views: number; // last known count, shown when the live count is unavailable
  chapters?: { at: number; label: string }[]; // start time in seconds
}

/** Filter buttons on /projects. They appear there in the order the projects first use them. */
export type Topic = 'Robotics' | 'Machine learning' | 'Research' | 'LLMs' | 'Statistics & algorithms';

export interface Project {
  id: number;
  title: string;
  shortTitle: string; // a few plain words, shown on the project tiles
  description: string;
  technologies: string[];
  category: string;
  topics: Topic[]; // which filter buttons on /projects show it
  image?: string;
  imageColor?: string; // show the whole image on this color instead of cropping it to fill the tile
  timeframe: string;
  current?: boolean; // true for the project currently being actively worked on
  interactive: boolean; // true for projects with interactive demos within the website
  demoUrl?: string; // internal path for interactive demos (e.g., '/projects/1/demo')
  externalLink?: string; // external URL (GitHub, external website, etc.) - doesn't mark as interactive
  githubUrl?: string; // GitHub repository URL
  details?: string; // Detailed information displayed in the Project Details section
  video?: string; // path under /public to a short clip (mp4/webm) or GIF shown at the top of the detail page
  gallery?: { src: string; caption: string }[]; // extra clips (mp4/webm/GIF) shown in a grid below the details
  galleryTitle?: string; // heading for the gallery / playlist section; defaults to "More Videos"
  tagline?: string; // one plain sentence, shown on the project tiles
  highlights?: { value: string; label: string }[]; // up to 3 headline numbers, each traceable to a source; shown on the home page
  youtube?: YouTubeVideo; // the project's main video; the view count is refreshed by lib/youtube.ts
  youtubePlaylist?: string; // YouTube playlist ID, embedded below the details; videos play one after the other
}

/** Order here is the order on /projects. Each project's facts live in its own file in content/. */
export const projects: Project[] = [
  juan,
  privateImputation,
  knolling,
  rocketFlightComputer,
  ragKnowledgeBase,
  vera,
  creativeCuration,
  stockModels,
  nocap,
  diabetesMl,
  wordle,
  mnist,
  mcmcFlights,
];

/** Home page "Featured" section, in order. The first one gets the large slot. */
export const featuredProjectIds = [9, 1, 8];

export function getProjectById(id: number): Project | undefined {
  return projects.find((project) => project.id === id);
}

