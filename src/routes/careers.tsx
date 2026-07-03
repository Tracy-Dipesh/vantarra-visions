import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { ArrowRight, Mail, Coffee, Compass, Sparkles } from "lucide-react";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Vantarra Technologies" },
      {
        name: "description",
        content:
          "Vantarra Technologies is not currently hiring. We keep an open list for future roles in design, engineering, and cybersecurity — say hello and we'll be in touch.",
      },
      { property: "og:title", content: "Careers — Vantarra Technologies" },
      {
        property: "og:description",
        content:
          "We're not hiring right now, but we keep an open list for future roles.",
      },
      { property: "og:url", content: "https://vantarra.com/careers" },
    ],
    links: [{ rel: "canonical", href: "https://vantarra.com/careers" }],
  }),
  component: CareersPage,
});

function CareersPage() {
  return (
    <>
      <Nav />
      <main className="relative overflow-hidden">
        {/* Ambient background */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-30" />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, #2563EB, transparent 70%)" }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-[500px] w-[500px] rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #14B8A6, transparent 70%)" }}
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <section className="container-narrow pt-36 pb-24 sm:pt-44">
          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
            </span>
            <span className="uppercase tracking-[0.18em]">Currently — closed for applications</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-7xl"
          >
            No open roles.{" "}
            <span className="italic text-muted-foreground">Yet.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-7 max-w-2xl text-[17px] leading-relaxed text-muted-foreground sm:text-lg"
          >
            Vantarra is a small studio and we grow one chair at a time. When we
            do open a seat, it usually goes to someone we've already been
            quietly following. That could be you.
          </motion.p>

          {/* Big feature card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative mt-14 overflow-hidden rounded-[2rem] border border-border p-8 sm:p-12"
            style={{
              background:
                "radial-gradient(600px 300px at 15% 15%, oklch(0.94 0.03 240 / 0.6), transparent 60%), radial-gradient(500px 300px at 85% 85%, oklch(0.94 0.05 190 / 0.55), transparent 60%), var(--card)",
            }}
          >
            <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  <Sparkles className="h-3.5 w-3.5" /> The open list
                </div>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Introduce yourself before we're hiring.
                </h2>
                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                  Send one honest email. What you make, what you want to make
                  next, and 2–3 links that show the best of it. We read every
                  one — no auto-reply, no black hole.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="mailto:careers@vantarra.tech?subject=Open%20list%20—%20introduction" className="btn-primary">
                    <Mail className="h-4 w-4" /> careers@vantarra.tech
                  </a>
                  <Link to="/contact" className="btn-ghost">
                    Or pitch a project <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Faux email */}
              <div className="relative rounded-2xl border border-border bg-background/70 p-5 shadow-sm backdrop-blur">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  <span className="ml-3 text-[11px] uppercase tracking-widest text-muted-foreground">Draft</span>
                </div>
                <div className="mt-4 space-y-2 border-t border-border pt-4 font-mono text-[12px] text-muted-foreground">
                  <div><span className="text-foreground/70">To:</span> careers@vantarra.tech</div>
                  <div><span className="text-foreground/70">Subject:</span> Hey — a bit about me</div>
                </div>
                <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm leading-relaxed text-foreground/80">
                  <p>Hi Vantarra,</p>
                  <p>I'm a <span className="rounded bg-primary/10 px-1 text-primary">___</span> based in <span className="rounded bg-primary/10 px-1 text-primary">___</span>.</p>
                  <p>Recent work I'm proud of:</p>
                  <p className="pl-3">→ <span className="underline decoration-dotted">link</span></p>
                  <p className="pl-3">→ <span className="underline decoration-dotted">link</span></p>
                  <p>What I want to build next: <span className="rounded bg-primary/10 px-1 text-primary">___</span></p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Disciplines row */}
          <div className="mt-14">
            <div className="flex items-center gap-4">
              <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                When we hire, it's usually one of these
              </span>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { title: "Design", body: "Product, brand, motion, editorial." },
                { title: "Engineering", body: "Web, mobile, backend, AI systems." },
                { title: "Security", body: "Offensive, defensive, GRC." },
              ].map((c, i) => (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="text-[11px] font-mono text-muted-foreground">0{i + 1}</div>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight">{c.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-primary via-primary to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* What working here is like */}
          <div className="mt-20 grid gap-10 lg:grid-cols-2">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                <Compass className="h-3.5 w-3.5" /> How we work
              </div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Small on purpose. Senior on purpose.
              </h2>
              <p className="mt-4 text-muted-foreground">
                We stay small so the person who scoped your work is the person
                who ships it. Everyone here owns something end-to-end. Nobody
                here is anyone's junior.
              </p>
            </div>
            <ul className="space-y-4">
              {[
                ["Remote-first", "Work from wherever you focus best. We overlap 4 hours daily."],
                ["Deep work over standups", "Async by default. Meetings only when they'd save time."],
                ["Fewer, better projects", "We take on a small number of clients each quarter."],
                ["Real ownership", "You ship your work with your name on it — not behind an account manager."],
              ].map(([title, body]) => (
                <li key={title} className="flex gap-4 rounded-xl border border-border bg-card/40 p-4">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <div>
                    <div className="text-sm font-semibold">{title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{body}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Footer strip */}
          <div className="mt-20 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-border p-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Coffee className="h-4 w-4" />
              Not in a rush. Neither are we. Introductions welcome any time.
            </div>
            <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Last reviewed · July 2026
            </span>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
