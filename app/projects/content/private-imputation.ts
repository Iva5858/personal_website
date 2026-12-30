import type { Project } from '../data';

export const privateImputation: Project = {
  id: 10,
  title: 'Privacy-Preserving Data Imputation (Confidential)',
  shortTitle: 'Private data imputation',
  description:
    "This project is confidential, so I can only show you the idea behind it. I'm in a team of 4 at Columbia, advised by Prof. Ali Hirsa, working with the European Investment Bank and the European Central Bank. We want deep learning to fill in missing data, so that the synthetic data still trains good models and follows EU and global data-protection rules. My part was re-implementing DP-TabSyn, a model that generates tables of data, with three ways of training it privately.",
  technologies: ['Python', 'PyTorch', 'Diffusion Models', 'Transformer VAE', 'Differential Privacy', 'DP-SGD', 'Opacus', 'FastDP'],
  category: 'Deep Learning',
  topics: ['Machine learning', 'Research'],
  image: '/images/projects/project10/cover.webp',
  imageColor: '#141414',
  tagline: "How do you fill gaps in sensitive data without exposing anyone? My team is working on it with the EIB and the ECB.",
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
