import { motion } from "framer-motion";
import { useState } from "react";

type Tech = { name: string; experience: string; projects: number; desc: string };

const cats: Record<string, Tech[]> = {
  Frontend: [
    { name: "React", experience: "6 yrs", projects: 90, desc: "Our default view layer for product UIs." },
    { name: "Next.js", experience: "5 yrs", projects: 60, desc: "SSR, ISR, and the App Router in production." },
    { name: "TypeScript", experience: "6 yrs", projects: 110, desc: "Every line we ship is typed." },
    { name: "Tailwind CSS", experience: "5 yrs", projects: 85, desc: "Design tokens, not utility soup." },
  ],
  Backend: [
    { name: "Node.js", experience: "7 yrs", projects: 95, desc: "APIs, workers, and edge functions." },
    { name: "NestJS", experience: "4 yrs", projects: 32, desc: "For structured, testable backends." },
    { name: "tRPC", experience: "3 yrs", projects: 28, desc: "End-to-end typesafe RPC for full-stack apps." },
    { name: "Go", experience: "3 yrs", projects: 12, desc: "For services that need to be fast and simple." },
  ],
  Database: [
    { name: "PostgreSQL", experience: "7 yrs", projects: 85, desc: "The boring, correct default." },
    { name: "Supabase", experience: "3 yrs", projects: 40, desc: "Postgres + auth + storage, done right." },
    { name: "Prisma", experience: "4 yrs", projects: 55, desc: "Type-safe ORM we actually trust." },
    { name: "ClickHouse", experience: "2 yrs", projects: 8, desc: "For analytics workloads at scale." },
  ],
  Cloud: [
    { name: "Vercel", experience: "5 yrs", projects: 70, desc: "For everything Next.js." },
    { name: "AWS", experience: "6 yrs", projects: 45, desc: "ECS, Lambda, RDS, S3 — the usual." },
    { name: "Cloudflare", experience: "4 yrs", projects: 30, desc: "Workers, R2, and edge caching." },
    { name: "Docker", experience: "6 yrs", projects: 70, desc: "Reproducible builds, everywhere." },
  ],
  CMS: [
    { name: "Sanity", experience: "4 yrs", projects: 35, desc: "Structured content editors love." },
    { name: "Contentful", experience: "3 yrs", projects: 18, desc: "For enterprise editorial teams." },
    { name: "Payload", experience: "2 yrs", projects: 10, desc: "Self-hosted, code-first CMS." },
  ],
  DevOps: [
    { name: "GitHub Actions", experience: "5 yrs", projects: 90, desc: "CI/CD that stays out of the way." },
    { name: "Terraform", experience: "4 yrs", projects: 22, desc: "Infra as code, when it matters." },
    { name: "Sentry", experience: "6 yrs", projects: 100, desc: "So we hear about bugs before you do." },
  ],
  AI: [
    { name: "OpenAI", experience: "3 yrs", projects: 28, desc: "GPT-powered features in production." },
    { name: "Vercel AI SDK", experience: "2 yrs", projects: 14, desc: "Streaming AI UIs without pain." },
    { name: "Embeddings + pgvector", experience: "2 yrs", projects: 12, desc: "Semantic search that works." },
  ],
};

const catNames = Object.keys(cats);

export function Technologies() {
  const [active, setActive] = useState<string>(catNames[0]);
  return (
    <section id="technologies" className="border-t border-border bg-surface/40 py-28 sm:py-36">
      <div className="container-narrow">
        <div className="max-w-2xl">
          <span className="eyebrow">Stack</span>
          <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            Tools we've earned the right to recommend.
          </h2>
        </div>

        <div className="mt-10 flex flex-wrap gap-1.5">
          {catNames.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full border px-4 py-2 text-sm transition-all ${
                active === c
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-foreground/80 hover:border-foreground/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cats[active].map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/80 p-6 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_60px_-30px_rgba(17,24,39,0.25)]"
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(135deg, color-mix(in oklab, var(--primary) 6%, transparent), color-mix(in oklab, var(--teal) 5%, transparent))",
                }}
              />
              <div className="relative">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-lg font-semibold">{t.name}</h3>
                  <span className="text-xs text-muted-foreground">{t.experience}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
                <div className="mt-5 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">{t.projects}</span> projects
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
