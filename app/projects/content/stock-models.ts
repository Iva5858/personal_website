import type { Project } from '../data';

export const stockModels: Project = {
  id: 6,
  title: 'Equity Strategy Research Platform',
  shortTitle: 'Strategy research platform',
  description:
    "I wanted to know whether a trading strategy works or just got lucky, so I built a Python platform to find out. I have backtested 215 strategy variants on it, with trading costs, a one-day delay before each trade and a test period kept aside. Almost none held up. One passed a test I had written down in advance, and I don't fully trust it yet.",
  technologies: ['Python', 'XGBoost', 'LightGBM', 'CatBoost', 'Optuna', 'scikit-learn', 'statsmodels', 'yfinance', 'FRED API', 'Pandas', 'NumPy'],
  category: 'Machine Learning',
  topics: ['Machine learning', 'Statistics & algorithms'],
  image: '/images/projects/project6/cover.webp',
  imageColor: '#ffd8bd',
  tagline: "I tested 215 trading strategies to find out which ones were just lucky.",
  timeframe: 'May 2026 - Present',
  current: true,
  interactive: true,
  githubUrl: 'https://github.com/Iva5858/stock_model_tester',
  details: `How a strategy is tested
- Rules are designed on data up to the end of 2017. The years from 2018 to December 15, 2026 are the test, and each suite of strategies is run on them once.
- A signal at one day's close trades at the next day's close, and pays 0.05% per stock trade or 0.02% for index funds.
- From the fourth round on, the rules, settings and pass mark are written down before any code runs.
- Stock tests use the companies that were in the S&P 500 at the time, including ones later removed. The first round used today's members, which made results look better: it created a fake 2.5% a year of outperformance.

What I found
- Over the test period the S&P 500 fund SPY had a Sharpe ratio of 0.59, returned 12.9% a year and fell 34% at its worst.
- No strategy beat SPY's Sharpe ratio by a statistically meaningful margin.
- One passed its written-in-advance test: buying companies that spend the most on research relative to their size. It scored 0.81 against 0.59. But 2026 alone decides that result, and it holds only about 18 companies.
- The best-looking early result, a quality and value mix, dropped from 1.19 before 2018 to 0.39 after.

A bug worth remembering
- An early version reported a Sharpe ratio of 1.51 next to a 99.99% loss. Both were wrong: each day's row held a 21-day return, so every price move was counted about 21 times.
- Scored correctly, the same predictions give 0.32 and a 43% loss. A test now guards against it.

Predicting single stocks
- The project began with models that predict one stock at a time. None of the 20 tested in version 2 beat simply guessing the historical average, which is why I moved to ranking stocks against each other.`,
};
