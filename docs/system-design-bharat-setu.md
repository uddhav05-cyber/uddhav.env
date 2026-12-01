# Bharat-Setu system design

[Audited source revision](https://github.com/uddhav05-cyber/Bharat_Setu/commit/3e819140efcc0299a081bfa0998c62b74914d7e4) · [Repository setup](https://github.com/uddhav05-cyber/Bharat_Setu/blob/3e819140efcc0299a081bfa0998c62b74914d7e4/README.md)

## Architecture

```mermaid
flowchart TD
  PWA["Farmer and field operator PWA"] --> API["FastAPI and role checks"]
  Dashboard["Officials' dashboard"] --> API
  API --> Verify["Carbon-Kosh verification"]
  API --> Village["Gram-Twin and Migration-Shield"]
  Mock["Mock satellite data"] --> Verify
  Verify --> Database["SQLite and local artifacts"]
  Village --> Database
  Database --> Voucher["Demo voucher after approval"]
```

## Run and verify

With Python 3.11+ and Node 18+, install `backend/requirements.txt`, then run `uvicorn main:app --port 8000` from `backend/`. In separate terminals install and run the Vite apps under `frontend/` and `farmer-app/`. From the backend directory run `python -m pytest tests/`.

## Scale and operational boundaries

Use role-scoped test accounts for replay. First measure write contention and dashboard queries. Before increasing concurrent writes to 10×, move state to shared Postgres and local artifacts to shared storage. Use an outbox and a verification-ID idempotency key for any real settlement.

## Edge cases

| Case | Current handling |
| --- | --- |
| Imagery confidence is below 80% | Send to yellow review even when estimates agree. |
| Variance is exactly 10% | Return yellow. |
| Variance is exactly 30% | Return yellow. |
| Satellite biomass is zero or negative | Variance calculation returns 100%. The confidence gate still applies. |
| Voucher call fails after approval | Retain the approved decision and log the gateway failure. Reconcile before retrying. |

## Measurement plan

// TODO: Add real metrics from these sources after a baseline and comparable cohort exist.

Use independently reviewed plot labels, submission/review event timestamps, and reconciled settlements. Compare review minutes, false-decision rate, and on-time settlement rate with the existing manual workflow. Keep synthetic payments outside a field cohort.

[Compare before and after with the measurement tool](measurement/README.md).
