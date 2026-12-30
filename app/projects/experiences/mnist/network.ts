/**
 * Runs the network from github.com/Iva5858/neural-network-from-scratch-mnist in the browser.
 * The data in public/data/mnist is written by scripts/export-mnist.py.
 */

export const SIDE = 28;
export const HIDDEN1 = 40;
export const HIDDEN2 = 20;
const SHAPES = [40 * 784, 40, 20 * 40, 20, 10 * 20, 10]; // W1, b1, W2, b2, W3, b3

/** The network after training on `seen` images. */
export type Stage = { seen: number; accuracy: number; params: Float32Array[] };
export type Sample = { digit: number; correct: boolean; pixels: Float32Array };
export type Network = { stages: Stage[]; samples: Sample[] };
export type Activations = { hidden1: Float32Array; hidden2: Float32Array; output: Float32Array };

type Meta = {
  stages: { seen: number; accuracy: number; scales: number[] }[];
  samples: { digit: number; correct: boolean }[];
};

export async function loadNetwork(): Promise<Network> {
  const get = async (file: string) => {
    const res = await fetch(`/data/mnist/${file}`);
    if (!res.ok) throw new Error(`${file} responded ${res.status}`);
    return res;
  };
  const [meta, weights, samples] = await Promise.all([
    get('network.json').then((r) => r.json() as Promise<Meta>),
    get('weights.bin').then((r) => r.arrayBuffer()),
    get('samples.bin').then((r) => r.arrayBuffer()),
  ]);

  let offset = 0;
  const stages = meta.stages.map(({ seen, accuracy, scales }) => ({
    seen,
    accuracy,
    params: SHAPES.map((length, i) => {
      const values = Float32Array.from(new Int8Array(weights, offset, length), (v) => v * scales[i]);
      offset += length;
      return values;
    }),
  }));
  return {
    stages,
    samples: meta.samples.map((s, i) => ({
      ...s,
      pixels: Float32Array.from(new Uint8Array(samples, i * SIDE * SIDE, SIDE * SIDE), (v) => v / 255),
    })),
  };
}

function layer(weights: Float32Array, bias: Float32Array, input: Float32Array): Float32Array {
  return bias.map((b, row) => {
    let sum = b;
    for (let i = 0; i < input.length; i++) sum += weights[row * input.length + i] * input[i];
    return 1 / (1 + Math.exp(-sum));
  });
}

export function run({ params: [w1, b1, w2, b2, w3, b3] }: Stage, input: Float32Array): Activations {
  const hidden1 = layer(w1, b1, input);
  const hidden2 = layer(w2, b2, hidden1);
  return { hidden1, hidden2, output: layer(w3, b3, hidden2) };
}

/**
 * Turns a drawing into what MNIST images look like: the digit scaled to fit 20x20 pixels and
 * placed by its center of mass in a 28x28 image. Returns null if nothing is drawn.
 */
export function toInput({ data, width, height }: ImageData): Float32Array | null {
  let minX = width, minY = height, maxX = -1, maxY = -1, mass = 0, cx = 0, cy = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const ink = data[(y * width + x) * 4 + 3];
      if (!ink) continue;
      minX = Math.min(minX, x); maxX = Math.max(maxX, x);
      minY = Math.min(minY, y); maxY = Math.max(maxY, y);
      mass += ink; cx += (x + 0.5) * ink; cy += (y + 0.5) * ink;
    }
  }
  if (!mass) return null;
  cx /= mass; cy /= mass;

  const cell = Math.max(maxX - minX + 1, maxY - minY + 1) / 20; // drawing pixels per network pixel
  const n = Math.max(1, Math.ceil(cell));
  const input = new Float32Array(SIDE * SIDE);
  for (let row = 0; row < SIDE; row++) {
    for (let col = 0; col < SIDE; col++) {
      let sum = 0;
      for (let j = 0; j < n; j++) {
        const y = Math.floor(cy + (row - SIDE / 2 + (j + 0.5) / n) * cell);
        if (y < 0 || y >= height) continue;
        for (let i = 0; i < n; i++) {
          const x = Math.floor(cx + (col - SIDE / 2 + (i + 0.5) / n) * cell);
          if (x >= 0 && x < width) sum += data[(y * width + x) * 4 + 3];
        }
      }
      input[row * SIDE + col] = sum / (n * n * 255);
    }
  }
  return input;
}
