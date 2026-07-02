import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader, PageCTA } from "@/components/site/PageHeader";
import { projects } from "@/lib/projects";

const categories = ["All", "Web", "SaaS", "E-commerce", "Mobile"] as const;

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Our Work — Websites, Apps, SaaS & E-commerce | Vantarra" },
      {
        name: "description",
        content:
          "Explore Vantarra Technologies' portfolio of websites, SaaS platforms, e-commerce stores and mobile apps designed and engineered for growing brands.",
      },
      { property: "og:title", content: "Work — Vantarra Technologies" },
      {
        property: "og:description",
        content:
          "Case studies of websites, SaaS, e-commerce and mobile apps built by Vantarra Technologies.",
      },
      { property: "og:url", content: "https://vantarra.com/work" },
    ],
    links: [{ rel: "canonical", href: "https://vantarra.com/work" }],
  }),
  component: WorkIndex,
});

function WorkIndex() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const filtered = cat === "All" ? projects : projects.filter((p) => p.category === cat);

  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow="Work"
          title="Selected case studies."
          intro="A small, curated set of the projects we're most proud of. Filter by discipline, then open any case study for the full story."
        />

        <section className="container-narrow pb-24">
          <div className="mb-10 flex flex-wrap gap-1.5">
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

          <div className="grid gap-6 sm:grid-cols-2">
            {filtered.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
              >
                <Link
                  to="/work/$slug"
                  params={{ slug: p.slug }}
                  className="group block"
                >
                  <div
                    className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-border transition-transform group-hover:-translate-y-1 group-hover:shadow-[0_30px_80px_-40px_rgba(17,24,39,0.35)]"
                    style={{ background: p.cover }}
                  >
                    {p.preview ? (
                      <img
                        src={p.preview}
                        alt={`${p.name} — live website preview`}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="absolute inset-8 rounded-xl bg-white/70 p-6 backdrop-blur">
                        <div className="h-2 w-16 rounded bg-primary/70" />
                        <div className="mt-4 h-6 w-3/4 rounded bg-foreground/80" />
                        <div className="mt-2 h-6 w-1/2 rounded bg-foreground/70" />
                      </div>
                    )}
                    <span className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full bg-white/90 opacity-0 transition-opacity group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-muted-foreground">
                        {p.industry} · {p.completedAt}
                      </div>
                      <h3 className="mt-1.5 text-xl font-semibold">{p.name}</h3>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        <PageCTA />
      </main>
      <Footer />
    </>
  );
}
