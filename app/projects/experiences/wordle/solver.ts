/**
 * Plays the solved decision tree from github.com/Iva5858/wordle_optimizer in the browser.
 * public/data/wordle/tree.json is that repo's docs/tree.json; guesses.txt is words/original_guesses.txt.
 */

/** A guess, then the next node for each color pattern. A plain word means "guess this, it's the answer". */
type Node = string | { guess: string; map: Record<string, Node> };
export type Strategy = { answers: string[]; tree: Node };
/** `left` is how many answers are still possible after the guess. */
export type Turn = { guess: string; pattern: string; left: number };

export const SOLVED = '22222';

/** Colors for a guess: 2 green, 1 yellow, 0 gray, following Wordle's repeated-letter rules. */
export function feedback(guess: string, answer: string): string {
  const unmatched: Record<string, number> = {};
  for (let i = 0; i < 5; i++) {
    if (guess[i] !== answer[i]) unmatched[answer[i]] = (unmatched[answer[i]] ?? 0) + 1;
  }
  let pattern = '';
  for (let i = 0; i < 5; i++) {
    if (guess[i] === answer[i]) pattern += '2';
    else if (unmatched[guess[i]]) {
      pattern += '1';
      unmatched[guess[i]]--;
    } else pattern += '0';
  }
  return pattern;
}

/** Every turn the bot takes to find `answer`, which must be one of the strategy's answers. */
export function solve({ answers, tree }: Strategy, answer: string): Turn[] {
  const turns: Turn[] = [];
  let node: Node | undefined = tree;
  let possible = answers;
  while (node) {
    const guess: string = typeof node === 'string' ? node : node.guess;
    const pattern = feedback(guess, answer);
    possible = possible.filter((w) => feedback(guess, w) === pattern);
    turns.push({ guess, pattern, left: possible.length });
    if (pattern === SOLVED) return turns;
    node = typeof node === 'string' ? undefined : node.map[pattern];
  }
  throw new Error(`The strategy does not cover "${answer}"`);
}

/** How many guesses the bot needs for every answer. */
export function guessCounts({ tree }: Strategy): Map<string, number> {
  const counts = new Map<string, number>();
  const walk = (node: Node, depth: number) => {
    if (typeof node === 'string') {
      counts.set(node, depth);
      return;
    }
    for (const [pattern, child] of Object.entries(node.map)) {
      if (pattern === SOLVED) counts.set(node.guess, depth);
      else walk(child, depth + 1);
    }
  };
  walk(tree, 1);
  return counts;
}

export async function loadStrategy(): Promise<Strategy> {
  const res = await fetch('/data/wordle/tree.json');
  if (!res.ok) throw new Error(`Strategy responded ${res.status}`);
  return res.json();
}

export async function loadExtraGuesses(): Promise<string[]> {
  const res = await fetch('/data/wordle/guesses.txt');
  if (!res.ok) throw new Error(`Word list responded ${res.status}`);
  return (await res.text()).trim().split(/\s+/);
}
