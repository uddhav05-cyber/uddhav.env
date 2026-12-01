import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const repository = 'https://github.com/uddhav05-cyber/Recover.ai';
const auditedCommit = '77d92f6a615c9da5ead6c50719119a12b9030013';

export const metadata: Metadata = {
  title: 'Recover.ai Case Study',
  description: 'How Recover.ai classifies failed subscription payments, applies recovery limits, and records decisions that billing operators can audit.',
};

const results = [
  { value: '0/60 → 14/60', label: 'Cases recovered', note: '+23.3 percentage points versus no action' },
  { value: '₹10,886', label: 'Simulated amount recovered', note: 'From ₹0 in the no-action baseline' },
  { value: '46/60', label: 'Cases unresolved or escalated', note: 'Includes pending payment links' },
];

const outcomes = [
  { title: 'Scheduled retry', description: 'A worker claims a due row in Postgres, logs intent, checks subscription status with Razorpay, and saves the outcome.' },
  { title: 'Payment link', description: 'The executor commits the request intent before calling Razorpay. It records the result in the audit trail.' },
  { title: 'Manual review or stop', description: 'Revoked mandates and ambiguous failures can be escalated. A blocked action ends at the guardrail.' },
];

function FlowArrow({ label }: { label: string }) {
  return (
    <div className="mx-auto flex w-fit items-center gap-2 px-2 py-3 text-sm text-muted-foreground">
      <ArrowDown aria-hidden="true" className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </div>
  );
}

function ArchitectureFlow() {
  return (
    <figure className="rounded-xl border border-border bg-card/50 p-4 sm:p-6" aria-labelledby="architecture-caption">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col rounded-lg border border-border bg-background p-4">
          <h3 className="text-base font-semibold text-foreground">Live webhook ingress</h3>
          <p className="mt-2 text-base text-muted-foreground">Razorpay → raw signature check → deduplicate by event ID → store as pending in PostgreSQL.</p>
          <p className="mt-4 border-l-2 border-dashed border-primary pl-3 text-sm font-medium text-foreground">Pending event consumer is missing from this checkout.</p>
        </div>
        <div className="flex flex-col rounded-lg border border-border bg-background p-4">
          <h3 className="text-base font-semibold text-foreground">Synthetic demo ingress</h3>
          <p className="mt-2 text-base text-muted-foreground">A seeded fixture invokes the recovery pipeline directly and supplies a simulated Razorpay client.</p>
          <p className="mt-4 text-sm font-medium text-primary">This is the path exercised by the simulation.</p>
        </div>
      </div>
      <FlowArrow label="Demo runner invokes the pipeline" />
      <div className="rounded-lg border border-border bg-background p-4 text-center">
        <h3 className="text-base font-semibold text-foreground">Diagnose → decide → apply guardrail</h3>
        <p className="mx-auto mt-2 max-w-2xl text-base text-muted-foreground">Classify the decline, propose an action, then enforce mandate status, retry count, and cooldown. Persist the decision in PostgreSQL.</p>
      </div>
      <FlowArrow label="Route on the policy and guardrail verdict" />
      <ul className="grid gap-3 md:grid-cols-3">
        {outcomes.map(({ title, description }) => (
          <li key={title} className="rounded-lg border border-border bg-background p-4">
            <h3 className="text-base font-semibold text-foreground">{title}</h3>
            <p className="mt-2 text-base text-muted-foreground">{description}</p>
          </li>
        ))}
      </ul>
      <FlowArrow label="Read recorded outcomes and audit history" />
      <div className="rounded-lg border border-border bg-background p-4 text-center">
        <h3 className="text-base font-semibold text-foreground">PostgreSQL → dashboard API → React dashboard</h3>
        <p className="mt-2 text-base text-muted-foreground">The operator sees the recovery funnel, exceptions, and the timeline behind each action.</p>
      </div>
      <figcaption id="architecture-caption" className="mt-4 text-sm text-muted-foreground">
        System flow for the audited checkout. The boxes distinguish the live ingestion boundary from the synthetic path used to exercise recovery.
      </figcaption>
    </figure>
  );
}

export default function RecoverCaseStudy() {
  const narrative = readFileSync(join(process.cwd(), 'content/case-studies/recover-ai.mdx'), 'utf8');

  return (
    <main id="main-content" className="mx-auto max-w-5xl px-5 pb-20 pt-24 sm:px-8 sm:pt-28">
      <Link href="/project/" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" /> All projects
      </Link>
      <article className="mt-6 space-y-12 sm:space-y-16">
        <header className="space-y-5">
          <h1 className="max-w-3xl font-display text-4xl leading-tight sm:text-6xl">Recover.ai: deciding when to retry a payment</h1>
          <p className="max-w-3xl text-lg leading-8 text-muted-foreground">When a subscription payment fails, a billing operator has to decide whether to wait, ask for a new payment method, or stop. Recover.ai makes that decision traceable to the decline, the policy, and the action that followed.</p>
          <p className="text-sm text-muted-foreground">Built with Python, FastAPI, PostgreSQL, Razorpay, and React.</p>
          <a href={repository} className="inline-flex min-h-11 items-center rounded-full border border-border px-5 text-sm font-medium hover:border-primary hover:text-primary">View on GitHub</a>
        </header>

        <section aria-labelledby="result-heading" className="space-y-4 border-t border-border pt-8">
          <h2 id="result-heading" className="font-display text-3xl sm:text-4xl">What the simulation showed</h2>
          <dl className="grid gap-3 sm:grid-cols-3">
            {results.map(({ value, label, note }) => (
              <div key={label} className="min-w-0 rounded-lg border border-border bg-card p-4 sm:p-5">
                <dt className="text-sm font-medium text-foreground">{label}</dt>
                <dd className="mt-2 font-display text-3xl leading-none text-primary">{value}</dd>
                <dd className="mt-2 text-sm text-muted-foreground">{note}</dd>
              </div>
            ))}
          </dl>
          <p className="max-w-3xl text-base leading-7 text-muted-foreground">Reproduced locally with PostgreSQL and a fake gateway using seed <code>20260826</code>. The baseline does nothing. This measures demo behavior, with no comparison against a merchant’s existing retry policy or real settled revenue.</p>
        </section>

        <section id="architecture" aria-labelledby="architecture-heading" className="scroll-mt-20 space-y-4 border-t border-border pt-8">
          <h2 id="architecture-heading" className="font-display text-3xl sm:text-4xl">Architecture &amp; how it works</h2>
          <ArchitectureFlow />
        </section>

        <div className="prose prose-stone dark:prose-invert max-w-none prose-lg prose-headings:scroll-mt-20 prose-a:text-primary prose-a:underline-offset-4 prose-pre:overflow-x-auto [&_table]:block [&_table]:overflow-x-auto">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{narrative}</ReactMarkdown>
        </div>

        <section aria-labelledby="demo-heading" className="space-y-4 border-t border-border pt-8">
          <h2 id="demo-heading" className="font-display text-3xl sm:text-4xl">What the operator sees</h2>
          <figure className="space-y-3">
            <Image src="/projects/recover-ai-dashboard.png" alt="Recover.ai demo dashboard showing sample recovery totals and links to exceptions and the audit trail" width={1918} height={904} className="h-auto w-full rounded-lg border border-border" />
            <figcaption className="text-sm leading-6 text-muted-foreground">Screenshot from a separate synthetic demo run. Its totals differ from the 60-case run above.</figcaption>
          </figure>
          <a className="inline-flex min-h-11 items-center text-sm font-medium text-primary underline underline-offset-4" href={`${repository}/blob/${auditedCommit}/docs/ARCHITECTURE.md`}>Read the repository’s architecture notes</a>
        </section>
      </article>
    </main>
  );
}
