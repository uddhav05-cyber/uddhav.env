# uddhav.env system design

[Audited source revision](https://github.com/uddhav05-cyber/uddhav.env/commit/3120bb1e063a3a3fa0d7d5b056b8832b53d22cab) · [Repository setup](https://github.com/uddhav05-cyber/uddhav.env/blob/3120bb1e063a3a3fa0d7d5b056b8832b53d22cab/README.md)

## Architecture

```mermaid
flowchart TD
  Local["Project data and MDX"] --> Next["Next.js routes"]
  PDF["Versioned résumé PDF"] --> Next
  Next --> Reader["Portfolio visitor"]
  Next --> Metadata["RSS and sitemap"]
  Reader --> Drive["Optional newer Drive copy"]
  Cache["Optional Redis"] --> Integration["Integration reads"]
  Integration --> Next
```

## Run and verify

Use the repository’s Node prerequisites and environment examples, install dependencies with `npm ci`, and start the source repo with `npm run dev`. Use `npm run build` and `npm test -- --runInBand` for a local release check. Keep integration keys in environment variables.

## Scale and operational boundaries

Separate asset requests from optional integration calls. Measure navigational p75 response and interaction times, cache hit rate, and upstream timeout rates at 10× representative navigation. The public reading and PDF paths have no account requirement.

## Edge cases

| Case | Current handling |
| --- | --- |
| Small viewport hides inline PDF | Direct open/download remain available. |
| A browser cannot display inline PDF | The object fallback points to the direct buttons. |
| A mobile visitor closes the menu | The former body scroll style is restored. |
| Redis credentials are absent | Reads miss and the adapter can fetch directly. |
| Redis does not have a value and the direct fetch also fails | The cache wrapper propagates the underlying fetch error. |

## Measurement plan

// TODO: Add real metrics from these sources after a baseline and comparable cohort exist.

Track mobile p75 LCP and INP by route, project-to-case-study click rate, and résumé link/download response success. Use aggregate analytics and synthetic probes, with comparable route and device mixes before and after changes.

[Compare before and after with the measurement tool](measurement/README.md).
