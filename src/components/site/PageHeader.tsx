import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { GlassSceneLazy } from "./GlassSceneLazy";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  scene?: "orb" | "torus" | "stack";
};

export function PageHeader({ eyebrow, title, intro, scene }: Props) {
  return (
    <section className="relative overflow-hidden pt-36 sm:pt-44">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-30" />

      <div className="container-narrow pb-20 sm:pb-24">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground"
        >
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span aria-hidden className="text-border">/</span>
          <span className="text-foreground">{eyebrow}</span>
        </nav>

        <div className={scene ? "grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-center" : ""}>
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-7xl"
            >
              {title}
            </motion.h1>
            {intro && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-7 max-w-2xl text-[17px] leading-relaxed text-muted-foreground sm:text-lg"
              >
                {intro}
              </motion.p>
            )}
          </div>
          {scene && (
            <div className="relative hidden aspect-square w-full lg:block">
              <div
                aria-hidden
                className="absolute inset-6 rounded-full opacity-70 blur-3xl"
                style={{
                  background:
                    "radial-gradient(closest-side, oklch(0.85 0.05 240 / 0.6), transparent 70%)",
                }}
              />
              <GlassSceneLazy
                variant={scene}
                className="relative h-full w-full"
                ariaLabel="Decorative 3D glass composition"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}


export function PageCTA({
  title = "Have a project in mind?",
  body = "We take on a small number of projects each quarter. If you're planning one, let's talk.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="container-narrow py-24">
      <div
        className="relative overflow-hidden rounded-3xl border border-border p-10 sm:p-14"
        style={{
          background:
            "radial-gradient(600px 300px at 20% 20%, oklch(0.94 0.03 240 / 0.55), transparent 60%), radial-gradient(500px 300px at 80% 80%, oklch(0.94 0.05 190 / 0.55), transparent 60%), var(--card)",
        }}
      >
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-muted-foreground">{body}</p>
          </div>
          <Link to="/contact" className="btn-primary">
            Start a project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
