import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
};

export function PageHeader({ eyebrow, title, intro }: Props) {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36 lg:pt-44">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-30" />

      <div className="container-narrow pb-12 sm:pb-20 lg:pb-24">
        {eyebrow && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 sm:mb-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{
                  background:
                    "conic-gradient(from 210deg at 50% 50%, #2563EB, #14B8A6, #2563EB)",
                }}
              />
              {eyebrow}
            </span>
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl text-balance text-[38px] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-6xl sm:leading-[1.02] sm:tracking-[-0.035em] lg:text-7xl"
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:mt-7 sm:text-lg"
          >
            {intro}
          </motion.p>
        )}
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
    <section className="container-narrow py-16 sm:py-24">
      <div
        className="relative overflow-hidden rounded-2xl border border-border p-6 sm:rounded-3xl sm:p-10 lg:p-14"
        style={{
          background:
            "radial-gradient(600px 300px at 20% 20%, oklch(0.94 0.03 240 / 0.55), transparent 60%), radial-gradient(500px 300px at 80% 80%, oklch(0.94 0.05 190 / 0.55), transparent 60%), var(--card)",
        }}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-8">
          <div className="max-w-xl">
            <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-[15px] text-muted-foreground sm:mt-4 sm:text-base">{body}</p>
          </div>
          <Link to="/contact" className="btn-primary w-full justify-center sm:w-auto">
            Start a project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
