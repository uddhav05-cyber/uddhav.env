# OpsPilot system design

[Audited source revision](https://github.com/uddhav05-cyber/OpsPilot/commit/0aeb36de8866bad40b0dfa1de34786445ba20fbe) · [Repository setup](https://github.com/uddhav05-cyber/OpsPilot/blob/0aeb36de8866bad40b0dfa1de34786445ba20fbe/README.md)

## Architecture

```mermaid
flowchart TD
  Operator["On-call question"] --> Gate["API key and request validation"]
  Gate --> Cache{"Answer cache"}
  Cache -->|Hit| Result["Answer with citations"]
  Cache -->|Miss| Retrieve["TF-IDF runbook retrieval"]
  Corpus["JSON runbooks"] --> Retrieve
  Retrieve -->|Weak match| Abstain["Insufficient context"]
  Retrieve -->|Strong match| Model["Configured provider"]
  Model --> Result
```

## Run and verify

In Python 3.11+ install the requirements, set a local API key and `LLM_PROVIDER=mock`, then run `python -m uvicorn opsilot.api.main:app --reload`. From the repository root run `python -m opsilot.evaluation.runner --cases tests/eval_cases.json` with the local package importable.

## Scale and operational boundaries

Keep the JSON corpus versioned per deployment. Compare warm and cold latency, model provider quotas, and per-replica cache size before adding shared infrastructure. Production rate limiting is configurable and the current cache is process-local. A wider deployment needs per-client credentials and deliberate limits.

## Edge cases

| Case | Current handling |
| --- | --- |
| Knowledge base is missing or is a directory | Startup fails with a diagnostic. |
| No runbook clears the relevance threshold | Return an insufficient-context answer. |
| Question includes opposing intent | Do not reuse or store a normalized answer for that question. |
| Cached answer has expired | Treat it as a miss. |
| Wrong or missing answer-route API key | Return an authentication error. |

## Measurement plan

// TODO: Add real metrics from these sources after a baseline and comparable cohort exist.

Use operator-labeled questions and the checked-in evaluator for correct-answer and citation rates. Use operator trial timers for time to usable procedure, and request spans for p95 latency. Record provider and cache state before comparing cohorts.

[Compare before and after with the measurement tool](measurement/README.md).
