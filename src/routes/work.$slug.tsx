import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageCTA } from "@/components/site/PageHeader";
import { projects } from "@/lib/projects";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.project.name} — Vantarra Work` },
          { name: "description", content: loaderData.project.seo.description },
          { property: "og:title", content: loaderData.project.seo.title },
          { property: "og:description", content: loaderData.project.seo.description },
        ]
      : [{ title: "Case study — Vantarra" }],
  }),
  notFoundComponent: () => (
    <>
      <Nav />
      <main className="container-narrow py-40 text-center">
        <span className="eyebrow">404</span>
        <h1 className="mt-4 text-4xl font-semibold">Case study not found</h1>
        <p className="mt-4 text-muted-foreground">The project you're looking for isn't here.</p>
        <Link to="/work" className="btn-primary mt-8 inline-flex">
          Back to work
        </Link>
      </main>
      <Footer />
    </>
  ),
  errorComponent: ({ error }) => (
    <>
      <Nav />
      <main className="container-narrow py-40 text-center">
        <h1 className="text-2xl font-semibold">Something went wrong</h1>
        <p className="mt-3 text-muted-foreground">{error.message}</p>
      </main>
      <Footer />
    </>
  ),
  component: CaseStudy,
});

function CaseStudy() {
  const { project: p } = Route.useLoaderData();

  return (
    <>
      <Nav />
      <main>
        <section className="relative overflow-hidden pt-36 sm:pt-44">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{ background: "var(--gradient-hero)" }}
          />
          <div className="container-narrow pb-12">
            <Link to="/work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" /> All work
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="rounded-full border border-border bg-card px-3 py-1">{p.industry}</span>
              <span>·</span>
              <span>{p.category}</span>
              <span>·</span>
              <span>{p.completedAt}</span>
            </div>
            <h1 className="mt-6 text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
              {p.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{p.description}</p>
          </div>
        </section>

        {/* Cover */}
        <section className="container-narrow">
          <div
            className="relative overflow-hidden rounded-3xl border border-border shadow-[0_40px_100px_-40px_rgba(17,24,39,0.35)]"
            style={{ background: p.cover }}
          >
            <div className="aspect-[16/9] p-10 sm:p-16">
              <div className="grid h-full grid-cols-6 gap-4">
                <div className="col-span-4 rounded-2xl bg-white/80 p-8 backdrop-blur">
                  <div className="h-3 w-20 rounded bg-primary/70" />
                  <div className="mt-6 h-8 w-4/5 rounded bg-foreground/85" />
                  <div className="mt-3 h-8 w-3/5 rounded bg-foreground/80" />
                  <div className="mt-8 space-y-3">
                    <div className="h-3 w-full rounded bg-foreground/15" />
                    <div className="h-3 w-5/6 rounded bg-foreground/15" />
                    <div className="h-3 w-4/6 rounded bg-foreground/15" />
                  </div>
                  <div className="mt-8 flex gap-3">
                    <span className="h-10 w-32 rounded-full bg-primary" />
                    <span className="h-10 w-28 rounded-full border border-foreground/20 bg-white" />
                  </div>
                </div>
                <div className="col-span-2 space-y-4">
                  <div className="h-1/2 rounded-2xl bg-white/85 p-5">
                    <div className="h-2.5 w-12 rounded bg-teal" />
                    <div className="mt-3 h-5 w-24 rounded bg-foreground/80" />
                    <div className="mt-4 h-24 rounded-xl bg-teal/20" />
                  </div>
                  <div className="h-[calc(50%-1rem)] rounded-2xl bg-white/85 p-5">
                    <div className="h-2.5 w-16 rounded bg-primary/70" />
                    <div className="mt-3 flex items-end gap-1.5">
                      {[60, 30, 80, 45, 90, 55, 70].map((h, i) => (
                        <span key={i} className="w-2.5 rounded-t bg-primary" style={{ height: h }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Details */}
        <section className="container-narrow py-24">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
            <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
              <Detail label="Client" value={p.client} />
              <Detail label="Industry" value={p.industry} />
              <Detail label="Delivered" value={p.completedAt} />
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Stack</div>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {p.stack.map((t: string) => (
                    <li key={t} className="rounded-full border border-border bg-card px-2.5 py-1 text-xs">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              {p.liveUrl && (
                <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
                  Visit website <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </aside>

            <div className="space-y-14">
              <Block title="The challenge">{p.challenge}</Block>
              <Block title="Our solution">{p.solution}</Block>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Results</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                  {p.results.map((r: string) => (
                    <li
                      key={r}
                      className="rounded-2xl border border-border bg-card p-5 text-[15px] font-medium"
                    >
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <PageCTA
          title="Planning something similar?"
          body="We take on a small number of projects each quarter. If yours fits, let's talk."
        />
      </main>
      <Footer />
    </>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-1.5 text-[15px] font-medium">{value}</div>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}
