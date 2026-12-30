import type { Project } from '../data';

export const wordle: Project = {
  id: 1,
  title: 'Provably Optimal Wordle Solver',
  description: 'A Wordle solver ranked #1 (tied) of 942 entries on the Wordle bot leaderboard, and a bot that plays the New York Times daily puzzle with it. It has had two versions. Version 1 picked the guess with the highest expected information gain and solved about 98% of games, but was not provably optimal. Version 2 runs a branch-and-bound search over the whole decision tree: it solves the 2,315 original answers in 7,920 guesses (3.4212 on average), the proven minimum. I originally built it to compete playfully with my grandmother, a retired English professor and lifelong word-game enthusiast.',
  technologies: ['Python', 'NumPy', 'Branch and Bound', 'Dynamic Programming', 'Information Theory', 'Selenium', 'Optimization'],
  category: 'Algorithms & Optimization',
  topics: ['Statistics & algorithms'],
  image: '/images/projects/project1/wordle_image.jpg',
  tagline: 'The #1 ranked Wordle bot, with a strategy proven impossible to beat.',
  highlights: [
    { value: '3.42', label: 'average guesses' },
    { value: '5', label: 'guesses at worst' },
    { value: '#1', label: 'of 942 bots (tied)' },
  ],
  timeframe: 'April 2025 - October 2026',
  interactive: true,
  githubUrl: 'https://github.com/Iva5858/wordle_optimizer',
  details: `Version 1: maximize information (2025)
- Scored each guess by its expected information gain (Shannon entropy), combined with letter-position frequencies and a worst-case score in a hand-tuned weighting.
- Tested on 1,355 historical answers: 98.3% of games solved, with 3.57 guesses on average in the games it won.
- It was greedy: it chose the best next guess without looking further ahead, so it was not provably optimal, and it lost on words such as "uvula", "kazoo" and "snafu".

Version 2: search the whole decision tree (October 2026)
- A strategy is a decision tree: a guess, then for every color pattern, the next guess. Version 2 searches for the tree with the fewest total guesses.
- The search is a depth-first branch-and-bound over an AND-OR tree, with results memoized per set of remaining answers, an admissible lower bound to prune guesses that cannot win, and the subtrees under the opening word solved in parallel.
- Result on the 2,315 original answers: 7,920 guesses in total, 3.4212 on average, never more than 5, opening with SALET.
- 7,920 is the proven minimum for these word lists (Bertsimas & Paskov, "An Exact Solution to Wordle", Operations Research 2025), so the tree is optimal.
- It is ranked #1 on the Wordle bot leaderboard, a first place it shares with 23 other entries: none of the 942 is lower.
- The tree is built in about 7 seconds on an 18-core laptop, and the tests compare the search against brute force on small word sets.

The daily bot
- A Selenium bot can play the New York Times puzzle in Chrome on a daily schedule, and logs each game.
- The Times has added answers that are not in the original lists, so the bot uses a second tree that also covers every answer the Times has used. A safety check keeps it from losing on words the tree has never seen.
- In a benchmark over every past NYT answer through October 2026 (1,920 answers), the bot's tree averages 3.4526 guesses with no losses.
- Tested on all 14,855 words the Times accepts, it loses on only three: JILLS, VILLS and ZILLS.`,
};
