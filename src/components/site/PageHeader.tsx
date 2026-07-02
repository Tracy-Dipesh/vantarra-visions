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
    <section className="relative overflow-hidden pt-36 sm:pt-44">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div className="container-narrow pb-16 sm:pb-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{eyebrow}</span>
        </nav>
        <span className="eyebrow">{eyebrow}</span>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-4 text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted-foreground sm:text-lg"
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
