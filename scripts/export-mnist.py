"""Retrains the network from github.com/Iva5858/neural-network-from-scratch-mnist and saves
snapshots of it for the /projects/2 page. Same architecture, data split, learning rate and
update order as that repo's nn.py; the only addition is a fixed random seed.

Usage: python scripts/export-mnist.py path/to/data/mnist.npz   (needs NumPy, takes under a minute)

Writes to public/data/mnist/:
  network.json   layer sizes, and for each snapshot its images seen, held-out accuracy and weight scales
  weights.bin    int8 weights; per snapshot: W1, b1, W2, b2, W3, b3 (row-major), each times its scale
  samples.bin    28x28 uint8 held-out images, in the order listed in network.json
"""

import json
import sys
from pathlib import Path

import numpy as np

SEED = 1
TRAIN = 40_000
EPOCHS = 3
LEARN_RATE = 0.07
SNAPSHOTS = [0, 100, 300, 1_000, 3_000, 10_000, 40_000, 80_000, 120_000]
OUT = Path(__file__).parent.parent / "public" / "data" / "mnist"

def sigmoid(x):
    return 1 / (1 + np.exp(-x))


def predict(params, images):
    a = images.T
    for w, b in zip(params[::2], params[1::2]):
        a = sigmoid(w @ a + b)
    return a.T


def quantize(p):
    scale = float(np.abs(p).max()) / 127 or 1.0
    return np.round(p / scale).astype(np.int8), scale


with np.load(sys.argv[1]) as f:
    raw, digits = f["x_train"], f["y_train"]
images = raw.reshape(len(raw), 784).astype("float32") / 255
labels = np.eye(10)[digits]
held_images, held_digits = images[TRAIN:], digits[TRAIN:]

rng = np.random.default_rng(SEED)
w1, w2, w3 = (rng.uniform(-0.5, 0.5, s) for s in [(40, 784), (20, 40), (10, 20)])
b1, b2, b3 = (np.zeros((n, 1)) for n in (40, 20, 10))
params = [w1, b1, w2, b2, w3, b3]

stages, blobs = [], []


def snapshot(seen):
    q = [quantize(p) for p in params]
    restored = [v * s for v, s in q]  # score what the page will actually run
    out = predict(restored, held_images)
    accuracy = float((out.argmax(1) == held_digits).mean())
    stages.append({"seen": seen, "accuracy": round(accuracy, 4), "scales": [s for _, s in q]})
    blobs.extend(v.tobytes() for v, _ in q)
    exact = float((predict(params, held_images).argmax(1) == held_digits).mean())
    print(f"{seen:>7} images seen: {accuracy:.2%} held out ({exact:.2%} before rounding)")
    return out


snapshot(0)
seen = 0
for _ in range(EPOCHS):
    for img, label in zip(images[:TRAIN], labels[:TRAIN]):
        x, l = img[:, None], label[:, None]
        h1 = sigmoid(w1 @ x + b1)
        h2 = sigmoid(w2 @ h1 + b2)
        o = sigmoid(w3 @ h2 + b3)
        # As in nn.py, each layer's error uses the weights already updated above it
        d3 = o - l
        w3 -= LEARN_RATE * d3 @ h2.T
        b3 -= LEARN_RATE * d3
        d2 = w3.T @ d3 * (h2 * (1 - h2))
        w2 -= LEARN_RATE * d2 @ h1.T
        b2 -= LEARN_RATE * d2
        d1 = w2.T @ d2 * (h1 * (1 - h1))
        w1 -= LEARN_RATE * d1 @ x.T
        b1 -= LEARN_RATE * d1
        seen += 1
        if seen in SNAPSHOTS:
            out = snapshot(seen)

# One held-out example of each digit it reads confidently, and the one it gets most confidently wrong
guess, sure = out.argmax(1), out.max(1)
right = [int(np.flatnonzero((held_digits == d) & (guess == d) & (sure > 0.95))[3]) for d in range(10)]
wrong_all = np.flatnonzero(guess != held_digits)
by_confidence = [int(i) for i in wrong_all[np.argsort(-sure[wrong_all])]]
wrong = [next(i for i in by_confidence if held_digits[i] == d) for d in range(10)]
print("wrong:", [(int(held_digits[i]), int(guess[i])) for i in wrong], f"{len(wrong_all)} of {len(held_digits)}")

OUT.mkdir(parents=True, exist_ok=True)
(OUT / "weights.bin").write_bytes(b"".join(blobs))
(OUT / "samples.bin").write_bytes(raw[TRAIN:][right + wrong].tobytes())
(OUT / "network.json").write_text(json.dumps({
    "layers": [784, 40, 20, 10],
    "stages": stages,
    "samples": [{"digit": int(held_digits[i]), "correct": i in right} for i in right + wrong],
}) + "\n")
