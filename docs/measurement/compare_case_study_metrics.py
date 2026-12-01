"""Compare a single metric across two cohorts from an aggregate-safe CSV export."""

import argparse
import csv
import json
import math
import statistics
from pathlib import Path


def load_samples(path: Path, metric: str) -> dict[str, list[float]]:
    samples: dict[str, list[float]] = {"before": [], "after": []}
    with path.open(newline="", encoding="utf-8-sig") as handle:
        reader = csv.DictReader(handle)
        if not {"cohort", "metric", "value"} <= set(reader.fieldnames or []):
            raise ValueError("Expected CSV columns: cohort,metric,value")
        for line, row in enumerate(reader, start=2):
            if row["metric"] != metric:
                continue
            cohort = row["cohort"]
            if cohort not in samples:
                raise ValueError(f"Line {line}: cohort must be before or after")
            try:
                value = float(row["value"])
            except (TypeError, ValueError) as error:
                raise ValueError(f"Line {line}: expected a numeric value") from error
            if not math.isfinite(value) or value < 0:
                raise ValueError(f"Line {line}: expected a finite, nonnegative value")
            samples[cohort].append(value)
    if not all(samples.values()):
        raise ValueError(f"{metric!r} needs at least one observation in each cohort")
    return samples


def percentile(samples: list[float], quantile: float) -> float:
    ordered = sorted(samples)
    return ordered[math.ceil(len(ordered) * quantile) - 1]


def aggregate(samples: list[float], method: str) -> float:
    if method == "p75":
        return percentile(samples, .75)
    if method == "p95":
        return percentile(samples, .95)
    if method == "rate":
        if any(value not in (0, 1) for value in samples):
            raise ValueError("Rate requires 0/1 input per observation")
        return 100 * statistics.mean(samples)
    if method == "median":
        return statistics.median(samples)
    return statistics.mean(samples)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv_path", type=Path)
    parser.add_argument("--metric", required=True)
    parser.add_argument("--aggregate", choices=("median", "mean", "p75", "p95", "rate"), required=True)
    args = parser.parse_args()

    try:
        samples = load_samples(args.csv_path, args.metric)
        before = aggregate(samples["before"], args.aggregate)
        after = aggregate(samples["after"], args.aggregate)
    except (OSError, ValueError) as error:
        parser.error(str(error))

    delta = after - before
    print(json.dumps({
        "metric": args.metric,
        "aggregate": args.aggregate,
        "before_n": len(samples["before"]),
        "after_n": len(samples["after"]),
        "before": round(before, 6),
        "after": round(after, 6),
        "change": round(delta, 6),
        "relative_change_percent": round(100 * delta / before, 6) if before else None,
    }, indent=2))


if __name__ == "__main__":
    main()
