# Autonomous Coding Agent system design

[Audited source revision](https://github.com/uddhav05-cyber/autonomous-coding-agent/commit/c6af49cae2cd36579abe43d1eb6fcf4dc57679ba) · [Repository setup](https://github.com/uddhav05-cyber/autonomous-coding-agent/blob/c6af49cae2cd36579abe43d1eb6fcf4dc57679ba/README.md)

## Architecture

```mermaid
flowchart TD
  Task["Developer task"] --> Loop["Single orchestrator"]
  Repo["Repository workspace"] --> Context["Search, rank, and budget"]
  Context --> Loop
  Loop --> Model["Model adapter"]
  Model --> Loop
  Loop --> Tools["Tool policy and executor"]
  Tools --> Repo
  Loop --> Stop["Terminal state and trace"]
```

## Run and verify

Use Python 3.11+, create a virtual environment, run `pip install -e ".[dev]"`, then `pytest tests/`. Configure `AUTONOMOUS_AGENT_` environment variables as needed. The workspace and timeout tests do not require a paid model.

## Scale and operational boundaries

Schedule isolated worktrees, bound provider concurrency, and compare model wait, context size, and verified completion before moving to multiple runners. Model-provider credentials belong to the runner. The repository does not document an authenticated multi-tenant service for this flow.

## Edge cases

| Case | Current handling |
| --- | --- |
| Path resolves outside the workspace | The workspace rejects the operation. |
| A symlink would escape the root | Filesystem boundary checks prevent it. |
| Writing a replacement file fails | Atomic replacement avoids exposing part of the new file. |
| Model response exceeds the allotted time | The orchestrator can enter a timed-out terminal state. |
| A run stops after multiple successful file edits | Inspect the worktree diff. Atomic file replacement does not provide transaction rollback across a task. |

## Measurement plan

// TODO: Add real metrics from these sources after a baseline and comparable cohort exist.

Compare fixed before/after task cohorts from a held-out benchmark. Export verified success as 0 or 1 per run, hands-on minutes, and provider cost per completed verified change. Record provider failures and failed-run cost in the cohort cost totals.

[Compare before and after with the measurement tool](measurement/README.md).
