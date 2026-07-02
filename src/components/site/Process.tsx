import { motion } from "framer-motion";
import {
  Compass,
  Microscope,
  PenLine,
  Palette,
  Code2,
  ShieldCheck,
  Rocket,
  LifeBuoy,
  Clock,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

type Step = {
  title: string;
  tagline: string;
  desc: string;
  duration: string;
  Icon: typeof Compass;
  deliverables: string[];
  tools: string[];
};

const steps: Step[] = [
  {
    title: "Discovery",
    tagline: "Understand before we design.",
    desc: "Working sessions with your team to map the business, users, constraints and the metric that actually matters. We leave with a sharp brief, not a fuzzy one.",
    duration: "Week 1",
    Icon: Compass,
    deliverables: ["Kickoff workshop", "Success metrics", "Signed brief"],
    tools: ["Notion", "Miro", "Loom"],
  },
  {
    title: "Research",
    tagline: "Evidence over opinions.",
    desc: "Competitive teardown, user interviews and analytics review. We surface what to build first — and what to intentionally leave out of v1.",
    duration: "Week 1–2",
    Icon: Microscope,
    deliverables: ["Competitive audit", "User insights", "Feature map"],
    tools: ["Dovetail", "Maze", "GA4"],
  },
  {
    title: "Wireframing",
    tagline: "Cheap experiments, big learnings.",
    desc: "Low-fidelity flows to pressure-test the structure before pixels get precious. Fast to change, faster to validate.",
    duration: "Week 2–3",
    Icon: PenLine,
    deliverables: ["User flows", "Wireframes", "Content structure"],
    tools: ["Figma", "FigJam"],
  },
  {
    title: "Design",
    tagline: "A system, not screens.",
    desc: "High-fidelity design system, reusable components and a clickable prototype your stakeholders can actually experience.",
    duration: "Week 3–5",
    Icon: Palette,
    deliverables: ["Design system", "Hi-fi screens", "Interactive prototype"],
    tools: ["Figma", "Rive", "Framer"],
  },
  {
    title: "Development",
    tagline: "Typed, tested, shipped weekly.",
    desc: "Production code in slices. Preview URLs every push, weekly demos, and CI that blocks anything that would degrade Core Web Vitals.",
    duration: "Week 4–9",
    Icon: Code2,
    deliverables: ["Component library", "Preview builds", "Weekly demos"],
    tools: ["Next.js", "TypeScript", "Vitest"],
  },
  {
    title: "QA & Security",
    tagline: "Break it before users can.",
    desc: "Automated + manual QA, WCAG 2.2 audits, cross-device checks and a full security pass — headers, dependencies, OWASP top-10.",
    duration: "Week 8–10",
    Icon: ShieldCheck,
    deliverables: ["QA report", "A11y audit", "Security checklist"],
    tools: ["Playwright", "Axe", "Snyk"],
  },
  {
    title: "Launch",
    tagline: "A calm, boring launch.",
    desc: "Staged rollout with rollbacks ready. DNS, SSL, analytics, monitoring and SEO redirects — nothing left to chance on go-live day.",
    duration: "Week 10",
    Icon: Rocket,
    deliverables: ["Go-live plan", "Analytics wired", "Monitoring live"],
    tools: ["Cloudflare", "Sentry", "Plausible"],
  },
  {
    title: "Support & Growth",
    tagline: "v1 is the beginning.",
    desc: "Ongoing partnership — SLAs, monitoring, iteration and the roadmap that carries the product from launch to real traction.",
    duration: "Ongoing",
    Icon: LifeBuoy,
    deliverables: ["SLA support", "Growth roadmap", "Monthly reports"],
    tools: ["Linear", "Statuspage", "Slack"],
  },
];

const principles = [
  {
    k: "Small team, senior only",
    v: "The people you meet on day one are the people writing the code on week ten. No handoffs to juniors.",
  },
  {
    k: "Weekly, visible progress",
    v: "Live preview links every week. You never wonder what we're working on — you're clicking it.",
  },
  {
    k: "Performance is a feature",
    v: "We hold a 95+ Lighthouse target as a hard gate. Slow ships don't ship.",
  },
  {
    k: "Security by default",
    v: "OWASP-aligned reviews, dependency scanning, and hardened headers on every build.",
  },
];

const stats = [
  { n: "120+", l: "Products shipped" },
  { n: "98%", l: "On-time launches" },
  { n: "< 1s", l: "Median LCP" },
  { n: "6 yrs", l: "Building the craft" },
];

export function Process() {
  return (
    <section id="process" className="relative">
      {/* Timeline */}
      <div className="container-narrow py-20 sm:py-24">
        <div className="relative">
          {/* Vertical spine (desktop) */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 md:block"
            style={{
              background:
                "linear-gradient(to bottom, transparent, var(--border) 8%, var(--border) 92%, transparent)",
            }}
          />

          <ol className="relative space-y-10 md:space-y-16">
            {steps.map((s, i) => {
              const left = i % 2 === 0;
              return (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.5, delay: 0.03 * i }}
                  className="relative md:grid md:grid-cols-[1fr_auto_1fr] md:items-start md:gap-8"
                >
                  {/* Card side */}
                  <div className={left ? "md:col-start-1 md:pr-4" : "md:col-start-3 md:pl-4"}>
                    <StepCard step={s} index={i} align={left ? "right" : "left"} />
                  </div>

                  {/* Node */}
                  <div className="relative hidden md:col-start-2 md:flex md:justify-center">
                    <div className="mt-6 flex flex-col items-center">
                      <span
                        className="grid h-11 w-11 place-items-center rounded-full bg-background text-xs font-semibold tracking-wider text-foreground shadow-soft"
                        style={{
                          border:
                            "1px solid color-mix(in oklab, var(--primary) 25%, var(--border))",
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>

                  {/* Meta side */}
                  <div
                    className={
                      left
                        ? "hidden md:col-start-3 md:block md:pl-4 md:pt-6"
                        : "hidden md:col-start-1 md:block md:pr-4 md:pt-6 md:text-right"
                    }
                  >
                    <div
                      className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted-foreground ${
                        left ? "" : "flex-row-reverse"
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" />
                      <span>{s.duration}</span>
                    </div>
                    <p
                      className={`mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground ${
                        left ? "" : "ml-auto"
                      }`}
                    >
                      {s.tagline}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Principles */}
      <div className="border-y border-border bg-surface/60">
        <div className="container-narrow py-20 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_1.4fr] lg:gap-16">
            <div>
              <span className="eyebrow">Principles</span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                The non-negotiables behind every project.
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                Process is only as good as what it protects. These four rules are how we keep the
                bar high — on the smallest marketing site and the largest platform build.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {principles.map((p, i) => (
                <motion.li
                  key={p.k}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/25"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full"
                      style={{
                        background:
                          "color-mix(in oklab, var(--primary) 10%, transparent)",
                        color: "var(--primary)",
                      }}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold">{p.k}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {p.v}
                      </p>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Stats + guarantee */}
      <div className="container-narrow py-20 sm:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <div className="text-4xl font-semibold tracking-tight">{s.n}</div>
              <div className="mt-2 text-sm text-muted-foreground">{s.l}</div>
            </motion.div>
          ))}
        </div>

        <div
          className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-border p-8 sm:p-10 lg:flex-row lg:items-center"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in oklab, var(--primary) 8%, var(--card)) 0%, var(--card) 60%)",
          }}
        >
          <div className="max-w-2xl">
            <span className="eyebrow">Our commitment</span>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              A fixed timeline, weekly demos, and code you own from day one.
            </h3>
            <p className="mt-3 text-muted-foreground">
              Every engagement ships with a clear timeline, a named lead, and a preview URL you can
              open any day of the week. If we miss a milestone, we say so — and we make it right.
            </p>
          </div>
          <a href="/contact" className="btn-primary shrink-0">
            Start a project <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  index,
  align,
}: {
  step: Step;
  index: number;
  align: "left" | "right";
}) {
  const { Icon } = step;
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-elegant sm:p-8 ${
        align === "left" ? "md:text-left" : "md:text-right"
      }`}
    >
      {/* Corner ornament */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full opacity-60 blur-3xl transition-opacity group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, var(--primary) 22%, transparent), transparent)",
        }}
      />

      <div
        className={`flex items-center gap-3 ${
          align === "right" ? "md:flex-row-reverse" : ""
        }`}
      >
        <span
          className="grid h-11 w-11 place-items-center rounded-2xl"
          style={{
            background: "color-mix(in oklab, var(--primary) 10%, white)",
            color: "var(--primary)",
            border: "1px solid color-mix(in oklab, var(--primary) 20%, var(--border))",
          }}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div className={align === "right" ? "md:text-right" : ""}>
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Phase {String(index + 1).padStart(2, "0")} · {step.duration}
          </div>
          <h3 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">{step.title}</h3>
        </div>
      </div>

      <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">{step.desc}</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Deliverables
          </div>
          <ul className="mt-2 space-y-1.5">
            {step.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2 text-sm">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  style={{ color: "var(--primary)" }}
                />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Tooling
          </div>
          <div
            className={`mt-2 flex flex-wrap gap-1.5 ${
              align === "right" ? "md:justify-end" : ""
            }`}
          >
            {step.tools.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
