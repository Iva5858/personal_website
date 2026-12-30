import type { ComponentType } from 'react';
import type { Project } from '../data';
import { JuanExperience } from './juan/JuanExperience';
import { KnollingExperience } from './knolling/KnollingExperience';
import { MnistExperience } from './mnist/MnistExperience';
import { CurationExperience } from './curation/CurationExperience';
import { DiabetesExperience } from './diabetes/DiabetesExperience';
import { ImputationExperience } from './imputation/ImputationExperience';
import { McmcExperience } from './mcmc/McmcExperience';
import { NocapExperience } from './nocap/NocapExperience';
import { NotesExperience } from './notes/NotesExperience';
import { RocketExperience } from './rocket/RocketExperience';
import { StockExperience } from './stock/StockExperience';
import { VeraExperience } from './vera/VeraExperience';
import { WordleExperience } from './wordle/WordleExperience';

/**
 * Projects with a page designed for them, by project id.
 * An experience owns everything between the site navigation and footer.
 * Projects not listed here use the default layout in [id]/page.tsx.
 */
export const experiences: Record<number, ComponentType<{ project: Project }> | undefined> = {
  9: JuanExperience,
  1: WordleExperience,
  2: MnistExperience,
  7: CurationExperience,
  4: DiabetesExperience,
  10: ImputationExperience,
  3: McmcExperience,
  5: NocapExperience,
  13: NotesExperience,
  12: RocketExperience,
  6: StockExperience,
  8: VeraExperience,
  // Unpublished lab work: recorded tidy-ups, shown only in local development until the lab agrees to publish them.
  11: process.env.NODE_ENV === 'production' ? undefined : KnollingExperience,
};
