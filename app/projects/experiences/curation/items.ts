/**
 * Invented uses with AI-generated scores, made for this page.
 * Scores run from 1 to 5, the scale crowd raters commonly use for this task.
 */
export interface Idea { text: string; original: number; practical: number }
export const ROUNDS: { object: string; ideas: Idea[] }[] = [
  { object: 'a brick', ideas: [
    { text: 'Prop a door open', original: 1, practical: 5 },
    { text: 'Grind it into pigment for red paint', original: 3.7, practical: 2.4 },
    { text: 'Use it as a bookend', original: 1.6, practical: 4.6 },
    { text: 'Warm it in the oven, wrap it, and heat a bed', original: 3, practical: 3.4 },
    { text: 'Lend it to friends in turn and collect a photo from everywhere it goes', original: 4.6, practical: 2.8 },
    { text: 'Edge a flower bed', original: 1.4, practical: 4.8 },
    { text: 'Press leftover dough flat under it', original: 2.6, practical: 3.9 },
    { text: 'Carve it into a stamp for printing fabric', original: 4, practical: 2.6 },
    { text: 'Lift weights with it', original: 2, practical: 4 },
    { text: 'Tune a set of them into a xylophone', original: 4.4, practical: 1.6 },
    { text: 'Put it in the toilet tank to save water', original: 2.8, practical: 3.7 },
    { text: 'Leave it in a stream for a year to measure how fast water wears stone', original: 4.2, practical: 2 },
  ] },
  { object: 'an umbrella', ideas: [
    { text: 'Hang it upside down as a lampshade', original: 3.1, practical: 3 },
    { text: 'Keep the sun off', original: 1.1, practical: 5 },
    { text: 'Line it with foil and cook an egg in the sun', original: 4.3, practical: 2.2 },
    { text: 'Lean on it as a walking stick', original: 1.5, practical: 4.4 },
    { text: 'Catch fruit shaken from a tree', original: 3.4, practical: 3.6 },
    { text: 'Reach something on a high shelf', original: 1.9, practical: 4.5 },
    { text: 'Print a star map inside it for lessons in daylight', original: 4.7, practical: 3 },
    { text: 'Shield a camera from rain', original: 1.7, practical: 4.7 },
    { text: 'Focus a phone’s sound toward one chair', original: 4.1, practical: 2.7 },
    { text: 'Dry socks on its ribs', original: 2.9, practical: 4 },
    { text: 'Grow a climbing plant over its bare frame', original: 3.7, practical: 3.3 },
    { text: 'Open twenty at once as the curtain for a street play', original: 4.5, practical: 1.9 },
  ] },
];
