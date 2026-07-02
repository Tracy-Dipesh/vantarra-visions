import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/projects";

const categories = ["All", "Web", "SaaS", "E-commerce", "Mobile"] as const;

function BrowserFrame({ project }: { project: Project }) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-border shadow-[0_30px_80px_-40px_rgba(17,24,39,0.35)]"
      style={{ background: project.cover }}
    >
      <div className="flex items-center gap-1.5 border-b border-black/5 bg-white/60 px-4 py-3 backdrop-blur">
        <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
        <span className="ml-3 truncate rounded-md bg-white px-2 py-1 text-[11px] text-muted-foreground">
          {project.slug}.com
        </span>
      </div>
      <div className="relative aspect-[16/10] p-8">
        <div className="grid h-full grid-cols-6 gap-3">
          <div className="col-span-4 rounded-xl bg-white/70 p-5 backdrop-blur">
            <div className="h-3 w-20 rounded bg-primary/70" />
            <div className="mt-4 h-6 w-3/4 rounded bg-foreground/80" />
            <div className="mt-2 h-6 w-1/2 rounded bg-foreground/70" />
            <div className="mt-6 space-y-2">
              <div className="h-2 w-full rounded bg-foreground/15" />
              <div className="h-2 w-5/6 rounded bg-foreground/15" />
              <div className="h-2 w-4/6 rounded bg-foreground/15" />
            </div>
            <div className="mt-6 flex gap-2">
              <span className="h-8 w-28 rounded-full bg-primary" />
              <span className="h-8 w-24 rounded-full border border-foreground/20 bg-white" />
            </div>
          </div>
          <div className="col-span-2 space-y-3">
            <div className="h-1/2 rounded-xl bg-white/80 p-4">
              <div className="h-2 w-10 rounded bg-teal" />
              <div className="mt-2 h-4 w-20 rounded bg-foreground/80" />
              <div className="mt-3 h-16 rounded-lg bg-teal/20" />
            </div>
            <div className="h-[calc(50%-0.75rem)] rounded-xl bg-white/80 p-4">
              <div className="h-2 w-16 rounded bg-primary/70" />
              <div className="mt-2 flex items-end gap-1">
                {[60, 30, 80, 45, 90, 55].map((h, i) => (
                  <span key={i} className="w-2 rounded-t bg-primary" style={{ height: h }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Portfolio() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const filtered = cat === "All" ? projects : projects.filter((p) => p.category === cat);

  return (
    <section id="work" className="relative py-28 sm:py-36">
      <div className="container-narrow">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="eyebrow">Featured work</span>
            <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Six recent projects we're proud of.
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-sm transition-all ${
                  cat === c
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-foreground/80 hover:border-foreground/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16 space-y-24">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.article
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.7 }}
                className={`grid gap-10 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <BrowserFrame project={p} />

                <div className="flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="rounded-full border border-border bg-card px-2.5 py-1">{p.industry}</span>
                    <span>·</span>
                    <span>{p.completedAt}</span>
                  </div>
                  <h3 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{p.name}</h3>
                  <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>

                  <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-muted-foreground">Client goal</dt>
                      <dd className="mt-1.5 text-sm">{p.challenge}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-muted-foreground">Our solution</dt>
                      <dd className="mt-1.5 text-sm">{p.solution}</dd>
                    </div>
                  </dl>

                  <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {p.results.map((r) => (
                      <li
                        key={r}
                        className="rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium"
                      >
                        {r}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {p.stack.map((t) => (
                      <span key={t} className="text-xs text-muted-foreground">
                        {t}
                      </span>
                    )).reduce<React.ReactNode[]>((acc, node, idx) => {
                      if (idx > 0) acc.push(<span key={`sep-${idx}`} className="text-xs text-muted-foreground">·</span>);
                      acc.push(node);
                      return acc;
                    }, [])}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
                        Visit website <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    <a href={`#work`} className="btn-ghost">
                      Read case study
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
