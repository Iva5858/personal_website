import type { Project } from '../data';

export const privateImputation: Project = {
  id: 10,
  title: 'Privacy-Preserving Data Imputation (Confidential)',
  description:
    'A team project for Deep Learning for OR & FE at Columbia, advised by Prof. Ali Hirsa, with the European Investment Bank and the European Central Bank. The goal is deep-learning imputation whose synthetic data trains models with little accuracy loss while meeting EU and global data-protection rules. My part: re-implementing DP-TabSyn with three differentially private training variants.',
  technologies: ['Python', 'PyTorch', 'Diffusion Models', 'Transformer VAE', 'Differential Privacy', 'DP-SGD', 'Opacus', 'FastDP'],
  category: 'Deep Learning',
  topics: ['Machine learning', 'Research'],
  image: '/images/projects/project10/columbia_logo.webp',
  imageFit: 'contain',
  timeframe: 'August 2026 - Present',
  current: true,
  interactive: true,
  details: `This project is confidential, so the results cannot be shared here.

Team goal
Deep-learning data imputation whose synthetic data can train models with little loss of accuracy, while meeting EU and global data-protection rules. Team of 4, advised by Prof. Ali Hirsa (Columbia, Deep Learning for OR & FE), with the European Investment Bank and the European Central Bank.

My part
- Re-implemented DP-TabSyn, a transformer VAE followed by latent diffusion.
- Built three differentially private training variants: FastDP, Opacus and manual DP-SGD.
- Compared the three on speed, memory and accuracy.

Data
The public UCI credit-default dataset (30,000 records).`,
};
