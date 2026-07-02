import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Hero3DLazy } from "./Hero3DLazy";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-40" />

      <div className="container-narrow grid gap-12 pb-24 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div className="flex flex-col justify-center">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-success" />
            Available for new projects · Q3 2026
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 text-balance text-[44px] leading-[1.02] font-semibold tracking-[-0.03em] sm:text-6xl lg:text-[76px]"
          >
            Building websites that{" "}
            <span className="relative inline-block">
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-1 h-3 rounded-md"
                style={{ background: "color-mix(in oklab, var(--teal) 30%, transparent)" }}
              />
              <span className="relative">grow businesses.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted-foreground sm:text-lg"
          >
            Vantarra Technologies designs and engineers high-performance websites,
            scalable web apps, and custom software for teams that want to stand out —
            not blend in.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link to="/contact" className="btn-primary">
              Start your project <span aria-hidden>→</span>
            </Link>
            <Link to="/work" className="btn-ghost">
              Explore our work
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 flex items-center gap-6 text-sm text-muted-foreground"
          >
            <div className="flex -space-x-2">
              {["#2563EB", "#14B8A6", "#10B981", "#111827"].map((c, i) => (
                <span
                  key={i}
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-background"
                  style={{ background: c }}
                />
              ))}
            </div>
            <p>
              Trusted by <span className="font-medium text-foreground">80+ teams</span> shipping better product.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative"
        >
          <Hero3DLazy />
        </motion.div>
      </div>
    </section>
  );
}
