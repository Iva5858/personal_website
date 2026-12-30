import type { Project } from '../data';

export const mcmcFlights: Project = {
  id: 3,
  title: 'Programming for Data Science Coursework: MCMC Algorithms & Flight Data Analysis (University of London)',
  description: 'A comprehensive statistical computing project completed for ST2195 (Programming for Data Science) at the University of London, consisting of two parts: (1) implementation and analysis of the Metropolis-Hastings MCMC algorithm for simulating random numbers from a Laplace distribution, and (2) analysis of commercial flight data from the 2009 ASA Statistical Computing and Graphics Data Expo. The project demonstrates proficiency in both R and Python, covering topics from Bayesian statistics and convergence diagnostics to logistic regression modeling and large-scale data analysis.',
  technologies: ['Python', 'R', 'Pandas', 'NumPy', 'Matplotlib'],
  category: 'Statistical Computing & Data Analysis',
  topics: ['Statistics & algorithms'],
  image: '/images/projects/project3/coursework_image.jpg',
  timeframe: 'September 2024 - April 2025',
  interactive: true,
  externalLink: 'https://doi.org/10.7910/DVN/HG7NV7', // dataset source
  details: `Coursework for ST2195 (Programming for Data Science) at the University of London. To respect academic integrity I do not share my submitted work or the full assignment, only the scope and methods.

Part 1: random walk Metropolis
- Simulated the Laplace distribution, f(x) = (1/2)exp(-|x|), with 10,000 iterations and a step size of 1.
- Compared the samples with the true curve using histograms and kernel density plots, and estimated the mean and standard deviation.
- Ran several chains with step sizes from 0.001 to 1 and measured convergence with the R-hat statistic.
- Worked on the log scale (accept when log u < log r), so tiny probabilities do not underflow.

Part 2: US flight data
- The 2009 ASA Data Expo dataset covers US commercial flights from October 1987 to April 2008: nearly 120 million records, 12 GB uncompressed. I used five consecutive years.
- Best times and days to fly: how delays change through the day and the week.
- Older planes: whether they are delayed more, by matching aircraft records to flights year by year.
- Diversions: a logistic regression per year on date, scheduled times, airport coordinates, distance and carrier, with plots of how the coefficients moved over time.

How it was done
- Both parts were written in R and in Python, using RMarkdown and Jupyter notebooks.`,
};
