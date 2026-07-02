import { motion } from "framer-motion";

const steps = [
  { title: "Discovery", desc: "We sit with your team to understand the business, the users, and the constraints." },
  { title: "Research", desc: "Competitive teardown, user interviews, and a clear picture of what to build first." },
  { title: "Wireframing", desc: "Low-fidelity flows to pressure-test the shape before we get precious about pixels." },
  { title: "Design", desc: "High-fidelity design system, components, and a prototype you can click through." },
  { title: "Development", desc: "Typed, tested, and shipped in slices. You see progress every week, not every quarter." },
  { title: "Testing", desc: "Automated + manual QA, accessibility audits, and real-device checks." },
  { title: "Launch", desc: "A calm, boring launch. Which is exactly how launches should feel." },
  { title: "Support", desc: "Ongoing partnership — monitoring, iteration, and the roadmap that comes after v1." },
];

export function Process() {
  return (
    <section id="process" className="container-narrow py-28 sm:py-36">
      <div className="max-w-2xl">
        <span className="eyebrow">Process</span>
        <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
          How we work, step by step.
        </h2>
        <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground">
          A calm, opinionated process refined over 120+ projects. No surprises, no
          endless scope debates — just steady progress and honest weekly demos.
        </p>
      </div>

      <ol className="relative mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <span
          aria-hidden
          className="pointer-events-none absolute left-6 right-6 top-6 hidden h-px lg:block"
          style={{ background: "linear-gradient(to right, transparent, var(--border), transparent)" }}
        />
        {steps.map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="relative rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex items-center gap-3">
              <span
                className="grid h-9 w-9 place-items-center rounded-full text-sm font-medium"
                style={{
                  background: "color-mix(in oklab, var(--primary) 10%, white)",
                  color: "var(--primary)",
                  border: "1px solid color-mix(in oklab, var(--primary) 20%, var(--border))",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-semibold">{s.title}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
