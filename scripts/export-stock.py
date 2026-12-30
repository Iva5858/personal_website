"""Collects the backtest results shown on /projects/6.

Usage: python scripts/export-stock.py path/to/stock_predicting

Reads results/alpha/suite_v*_main/suite.json (suite_retest_v3 is left out: it repeats old trials).
Writes public/data/stock/trials.json. Paper-trading results come from scripts/publish_paper.py in that project.
"""

import json
import sys
from pathlib import Path

OUT = Path(__file__).parent.parent / "public" / "data" / "stock"
BENCHMARKS = {"buy_hold", "equal_weight", "blend"}

suites = sorted(Path(sys.argv[1]).glob("results/alpha/suite_v*_main/suite.json"),
                key=lambda p: int(p.parent.name.split("_")[1][1:]))
trials, strategies, bar, spy = [], {}, None, None
for path in suites:
    suite = json.loads(path.read_text())
    trials += suite["dev_trial_sharpes_ann"]
    if suite["n_trials_dev"] != len(trials):
        sys.exit(f"{path}: expected {suite['n_trials_dev']} trials so far, found {len(trials)}")
    bar = suite["expected_max_sharpe_by_luck_ann"]
    for name, r in suite["results"].items():
        pair = [round(r["summary"][p]["sharpe"], 3) for p in ("dev", "holdout")]
        if name == "buy_hold":
            spy = pair
        if name not in BENCHMARKS and "[" not in name:
            strategies.setdefault(name, pair)
    last = suite["protocol"]["end"]

OUT.mkdir(parents=True, exist_ok=True)
(OUT / "trials.json").write_text(json.dumps({
    "luckBar": round(bar, 3), "spy": spy, "dataEnd": last,
    "trials": [round(t, 3) for t in trials],
    "strategies": [{"name": k, "before": a, "after": b} for k, (a, b) in strategies.items()],
}))
print(len(trials), "trials,", len(strategies), "strategies, luck bar", round(bar, 3))
