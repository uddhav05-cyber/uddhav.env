import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowDown, ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { CASE_STUDIES } from '@/features/projects/infrastructure/caseStudyData';
import { PROJECT_DATA } from '@/features/projects/infrastructure/projectData';

interface PageProps {
  params: Promise<{ project: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(CASE_STUDIES).map((project) => ({ project }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { project } = await params;
  const record = PROJECT_DATA.find(({ id }) => id === project);
  if (!record || !Object.hasOwn(CASE_STUDIES, project)) notFound();

  const study = CASE_STUDIES[project];
  return { title: `${record.title} Case Study`, description: study.description };
}

export default async function ProjectCaseStudy({ params }: PageProps) {
  const { project } = await params;
  const repository = PROJECT_DATA.find(({ id }) => id === project)?.link;
  if (!repository || !Object.hasOwn(CASE_STUDIES, project)) notFound();

  const study = CASE_STUDIES[project];
  const narrative = readFileSync(join(process.cwd(), 'content', 'case-studies', `${project}.mdx`), 'utf8');

  return (
    <main id="main-content" className="mx-auto max-w-5xl px-5 pb-20 pt-24 sm:px-8 sm:pt-28">
      <Link href="/project/" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" /> All projects
      </Link>
      <article className="mt-6 space-y-12 sm:space-y-16">
        <header className="space-y-5">
          <h1 className="max-w-3xl font-display text-4xl leading-tight sm:text-6xl">{study.title}</h1>
          <p className="max-w-3xl text-lg leading-8 text-muted-foreground">{study.description}</p>
          <p className="text-sm text-muted-foreground">Built with {study.stack}.</p>
          <a href={repository} className="inline-flex min-h-11 items-center rounded-full border border-border px-5 text-sm font-medium hover:border-primary hover:text-primary">
            View on GitHub
          </a>
        </header>
        <section aria-labelledby="result-heading" className="space-y-4 border-t border-border pt-8">
          <h2 id="result-heading" className="font-display text-3xl sm:text-4xl">{study.evidenceHeading}</h2>
          {study.results && (
            <dl className="grid gap-3 sm:grid-cols-3">
              {study.results.map(({ label, value, note }) => (
                <div key={label} className="min-w-0 rounded-lg border border-border bg-card p-4 sm:p-5">
                  <dt className="text-sm font-medium text-foreground">{label}</dt>
                  <dd className="mt-2 font-display text-3xl leading-none text-primary">{value}</dd>
                  <dd className="mt-2 text-sm text-muted-foreground">{note}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="max-w-3xl text-base leading-7 text-muted-foreground">{study.evidence}</p>
        </section>
        <section id="architecture" aria-labelledby="architecture-heading" className="scroll-mt-20 space-y-4 border-t border-border pt-8">
          <h2 id="architecture-heading" className="font-display text-3xl sm:text-4xl">Architecture &amp; how it works</h2>
          <figure className="rounded-xl border border-border bg-card/50 p-4 sm:p-6" aria-labelledby="architecture-caption">
            <ol className="list-none">
              {study.architecture.map(({ connector, nodes }) => (
                <li key={nodes[0].title}>
                  {connector && (
                    <p className="mx-auto flex w-fit items-center gap-2 px-2 py-3 text-sm text-muted-foreground">
                      <ArrowDown aria-hidden="true" className="h-4 w-4 shrink-0" /> {connector}
                    </p>
                  )}
                  <div className={nodes.length > 1 ? 'grid gap-4 md:grid-cols-2' : undefined}>
                    {nodes.map(({ title, description }) => (
                      <div key={title} className="min-w-0 rounded-lg border border-border bg-background p-4">
                        <h3 className="text-base font-semibold text-foreground">{title}</h3>
                        <p className="mt-2 text-base text-muted-foreground">{description}</p>
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
            <figcaption id="architecture-caption" className="mt-4 text-sm text-muted-foreground">{study.caption}</figcaption>
          </figure>
        </section>
        <div className="prose prose-stone dark:prose-invert max-w-none prose-lg prose-headings:scroll-mt-20 prose-a:text-primary prose-a:underline-offset-4 prose-pre:overflow-x-auto [&_table]:block [&_table]:overflow-x-auto">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{narrative}</ReactMarkdown>
        </div>
        <a href={`${repository}/commit/${study.commit}`} className="inline-flex min-h-11 items-center text-sm font-medium text-primary underline underline-offset-4">
          View the source revision for this case study
        </a>
      </article>
    </main>
  );
}
