# BreathBudget system design

[Audited source revision](https://github.com/uddhav05-cyber/Breathbudget/commit/fea312541daec255f15cdebc774471c5a2060ae1) · [Repository setup](https://github.com/uddhav05-cyber/Breathbudget/blob/fea312541daec255f15cdebc774471c5a2060ae1/README.md)

## Architecture

```mermaid
flowchart TD
  Browser["Household activity slots"] --> API["FastAPI validation and quotas"]
  Replay["Delhi replay"] --> Conditions["Hourly conditions"]
  Live["Live weather and air-quality feed"] --> Conditions
  Conditions --> Engine["Deterministic planner"]
  API --> Engine
  Engine --> Facts["Dose and feasible changes"]
  Facts --> Template["Built-in explanation"]
  Facts --> Narration["Guarded optional narration"]
  Narration -->|Rejected or unavailable| Template
```

## Run and verify

With Python 3.12, install `requirements.txt` and run `make run`. The bundled Delhi replay works without a provider key. Run `python -m pytest -q tests/test_replay_budget.py` and `make bench` from the repository root to check the estimates and measure calculator performance.

## Scale and operational boundaries

Engine requests are stateless apart from bounded caches and quotas. Profile replay and live conditions separately. At 10×, consider shared caching and edge quotas before raising upstream concurrency. Gemini credentials stay in the server process when that optional path is enabled.

## Edge cases

| Case | Current handling |
| --- | --- |
| No live feed is available | The bundled Delhi replay remains usable. |
| Activity slots overlap or cross midnight | The planner rejects invalid schedules. |
| Several proposed changes conflict | Apply compatible swaps and recalculate the day each time. |
| LLM produces unsupported claims | The guard rejects the output and the app can use the deterministic explanation. |
| Zero exposure leaves no divided-by-zero percentage | The combined plan returns zero savings and no steps. |

## Measurement plan

// TODO: Add real metrics from these sources after a baseline and comparable cohort exist.

Capture time to a usable routine and adoption in consented studies. Measure calculator p95 from request spans, split by replay, live input, and provider fallback. The Delhi fixture verifies modeled dose changes and does not measure personal exposure or health.

[Compare before and after with the measurement tool](measurement/README.md).
