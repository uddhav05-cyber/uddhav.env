interface ArchitectureNode {
  title: string;
  description: string;
}

interface CaseStudy {
  title: string;
  description: string;
  stack: string;
  commit: string;
  evidenceHeading: string;
  evidence: string;
  results?: ReadonlyArray<{ label: string; value: string; note: string }>;
  architecture: ReadonlyArray<{
    connector?: string;
    nodes: ReadonlyArray<ArchitectureNode>;
  }>;
  caption: string;
}

export const CASE_STUDIES: Readonly<Record<string, CaseStudy>> = {
  'autonomous-coding-agent': {
    title: 'Autonomous Coding Agent: controlling what the model can change',
    description: 'A developer hands the agent a task in an unfamiliar repository. The runner must choose relevant context, constrain file operations, and make its stopping point visible to the developer.',
    stack: 'Python, Pydantic, pytest, and Docker',
    commit: 'c6af49cae2cd36579abe43d1eb6fcf4dc57679ba',
    evidenceHeading: 'What the tests cover',
    evidence: 'The source includes workspace lifecycle tests and an isolated test that checks the terminal state when a model call times out. End-to-end task success and time saved still need a benchmark with held-out repositories.',
    architecture: [
      { nodes: [
        { title: 'Task and workspace', description: 'A task enters the orchestrator with a configured repository root.' },
        { title: 'Repository context', description: 'Discovery, search, and relevance scoring feed a selector and token budget.' },
      ] },
      { connector: 'Assemble context for the model', nodes: [
        { title: 'Model adapter inside one orchestration loop', description: 'The adapter receives selected context. The loop tracks progress and handles pauses, completion, and time limits.' },
      ] },
      { connector: 'Check proposed tool calls', nodes: [
        { title: 'Controlled workspace operation', description: 'The tool layer resolves permitted operations through workspace interfaces. The filesystem boundary validates paths and replaces files atomically.' },
        { title: 'Stop and record state', description: 'The orchestrator can stop on a time limit or another terminal condition. Independent end-to-end verification remains on the roadmap.' },
      ] },
    ],
    caption: 'The case study covers the repository, model, and tool boundaries in the audited implementation.',
  },
  'bharat-setu': {
    title: 'Bharat-Setu: deciding which farm claims need a reviewer',
    description: 'A village-level entrepreneur submits a biomass estimate for a farm plot. The pilot turns mock satellite inputs into a review decision and gives officials a village map and a crisis alert view.',
    stack: 'Python, FastAPI, SQLite, SQLAlchemy, React, and PyJWT',
    commit: '3e819140efcc0299a081bfa0998c62b74914d7e4',
    evidenceHeading: 'What the pilot demonstrates',
    evidence: 'The repository covers traffic-light thresholds and verification in tests. The audited path uses mock satellite imagery and demo payment adapters. Field accuracy, reviewer time, and payout outcomes still need a pilot with independently verified records.',
    architecture: [
      { nodes: [
        { title: 'Farmer and field operator PWA', description: 'Farm plots and field inputs go to the FastAPI service. Protected routes use JWT and role checks.' },
        { title: 'Officials’ React dashboard', description: 'Officials inspect verification, village map, and crisis alert views.' },
      ] },
      { connector: 'Route to the domain services', nodes: [
        { title: 'Carbon-Kosh', description: 'Mock optical or radar inputs feed a biomass calculation. Confidence and variance decide the traffic-light status.' },
        { title: 'Gram-Twin and Migration-Shield', description: 'Village data feeds a GeoJSON view. Boolean thresholds flag crisis conditions for review.' },
      ] },
      { connector: 'Persist the decision and handle follow-up', nodes: [
        { title: 'SQLite and local storage', description: 'Save verification history and its reasoning. Keep supporting artifacts on local disk.' },
        { title: 'Demo settlement', description: 'An approved verification with positive carbon tonnage can call the mock voucher gateway after the verification commit.' },
      ] },
    ],
    caption: 'The satellite and payment boundaries are simulated in the audited pilot.',
  },
  opspilot: {
    title: 'OpsPilot: answering from the runbook, with a source',
    description: 'An on-call operator needs the procedure that applies to an incident. OpsPilot retrieves the most relevant runbooks, attaches citations, and returns an insufficient-context response when retrieval falls short.',
    stack: 'Python, FastAPI, scikit-learn, SlowAPI, and configurable mock, Gemini, or OpenAI providers',
    commit: '0aeb36de8866bad40b0dfa1de34786445ba20fbe',
    evidenceHeading: 'What the evaluation measures',
    evidence: 'The checked-in evaluation runner reports answer accuracy, handling of unanswerable questions, source recall, and latency on a labeled question set. The mock provider makes that path reproducible offline. On-call time saved and live-provider quality remain unmeasured here.',
    architecture: [
      { nodes: [
        { title: 'JSON runbooks at startup', description: 'FastAPI loads the configured runbook file and initializes an in-process TF-IDF retriever.' },
        { title: 'Authenticated question', description: 'The answer route checks the API key, production rate limits, and the request schema.' },
      ] },
      { connector: 'Check the cache and score the runbooks on a miss', nodes: [
        { title: 'Answer cache', description: 'TTL and provider settings bound answer reuse. Questions with opposing action words bypass caching.' },
        { title: 'Retrieval threshold', description: 'Low-relevance results return insufficient context. Relevant runbooks are passed to the configured provider.' },
      ] },
      { connector: 'Return a cited answer or an explicit refusal to guess', nodes: [
        { title: 'Answer, citations, and cache flag', description: 'Responses identify the retrieved runbook IDs and report which provider and model served the answer.' },
      ] },
    ],
    caption: 'The cache and retrieval index live inside the service process in this checkout.',
  },
  'portfolio-website': {
    title: 'uddhav.env: publishing a portfolio without runtime dependencies for every page',
    description: 'A recruiter should be able to read the work, open a résumé, and jump to the source from a phone. The portfolio keeps published material in the repo and uses optional services where they add value.',
    stack: 'Next.js, TypeScript, React, Tailwind CSS, MDX, Jest, and optional Upstash Redis',
    commit: '3120bb1e063a3a3fa0d7d5b056b8832b53d22cab',
    evidenceHeading: 'What the repository verifies',
    evidence: 'Navigation tests cover modal dismissal and anchor navigation. Redis tests cover absent credentials and direct fetching on a cache miss. These checks protect known behavior, while mobile interaction performance and recruiter conversion still need field data.',
    architecture: [
      { nodes: [
        { title: 'Versioned project records and MDX', description: 'Project data and posts supply the project and writing routes.' },
        { title: 'Versioned résumé PDF', description: 'The résumé route links to a bundled PDF and can link to a newer copy in Drive.' },
      ] },
      { connector: 'Render through the Next.js App Router', nodes: [
        { title: 'Portfolio, writing, and résumé routes', description: 'The server renders routes and metadata. React handles navigation and controls in the browser.' },
        { title: 'Optional integrations', description: 'The Redis adapter is used only when configured. It reports unavailable reads as misses so callers can use their fetch function.' },
      ] },
      { connector: 'Serve the readable pages and static assets', nodes: [
        { title: 'Desktop and mobile navigation', description: 'The mobile menu uses a native dialog. The résumé exposes direct PDF actions alongside desktop inline viewing.' },
      ] },
    ],
    caption: 'The linked GitHub commit is the audited public source. This private case study preview is a separate deployment.',
  },
  breathbudget: {
    title: 'BreathBudget: recomputing a day of pollution exposure',
    description: 'Families planning a day in winter smog need to compare changes to a real routine. BreathBudget estimates a full day and shows which compatible changes most reduce its modeled inhaled particle mass.',
    stack: 'Python, FastAPI, vanilla JavaScript, Open-Meteo, and optional Gemini',
    commit: 'fea312541daec255f15cdebc774471c5a2060ae1',
    evidenceHeading: 'What the Delhi replay showed',
    evidence: 'The repository’s golden test compares a separate minute-by-minute calculation with the API for one adult routine and one historical Delhi fixture. The figures are modeled inhaled PM₂.₅. Personal exposure and health outcomes were not measured.',
    results: [
      { label: 'Original routine', value: '601.80 µg', note: '24-hour baseline' },
      { label: 'First swap', value: '540.48 µg', note: '10.19% below baseline' },
      { label: 'Combined plan', value: '449.46 µg', note: '25.31% below baseline' },
    ],
    architecture: [
      { nodes: [
        { title: 'Household schedule', description: 'The browser edits activity slots and keeps household preferences on the device.' },
        { title: 'Hourly conditions', description: 'The API uses the bundled Delhi fixture or fetches live weather and particulate estimates.' },
      ] },
      { connector: 'Validate the day and calculate the exposure', nodes: [
        { title: 'Deterministic planner', description: 'Integrate concentration, inhalation rate, and minutes. Recompute compatible swaps on the current schedule so their savings are not double-counted.' },
      ] },
      { connector: 'Turn calculated facts into an explanation', nodes: [
        { title: 'Optional Gemini narration', description: 'The provider receives a constrained set of facts. A schema and claim guard check the reply.' },
        { title: 'Deterministic output', description: 'The interface displays the dose, combined plan, and evidence. If the provider is unavailable or its output cannot pass validation, the built-in template supplies the explanation.' },
      ] },
    ],
    caption: 'Replay and live conditions share the same calculation path. The optional narrator does not control the estimate.',
  },
};
