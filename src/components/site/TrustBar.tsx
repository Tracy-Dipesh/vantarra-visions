import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef } from "react";

const stats = [
  { label: "Projects delivered", value: 120, suffix: "+" },
  { label: "Happy clients", value: 74, suffix: "" },
  { label: "Technologies used", value: 32, suffix: "" },
  { label: "Industries served", value: 14, suffix: "" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const mv = useMotionValue(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v).toString() + suffix;
      },
    });
    return controls.stop;
  }, [inView, to, suffix, mv]);

  return <span ref={ref}>0{suffix}</span>;
}

const logos = [
  "Northwind", "Lumen", "Atlas", "Kaya", "Orbit", "Meridian",
  "Halyard", "Vela", "Cinder", "Rowan", "Marlow", "Kestrel",
];

export function TrustBar() {
  return (
    <section className="relative border-y border-border bg-surface/60">
      <div className="container-narrow py-14">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="min-w-0 border-l border-border pl-4 sm:pl-5"
            >
              <div className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-xs text-muted-foreground sm:text-sm">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-border py-8">
        <div className="animate-marquee flex w-max items-center gap-12 whitespace-nowrap opacity-60">
          {[...logos, ...logos].map((l, i) => (
            <span key={i} className="text-xl font-semibold tracking-tight text-muted-foreground">
              {l}
            </span>
          ))}
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-24"
          style={{ background: "linear-gradient(to right, var(--surface), transparent)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-24"
          style={{ background: "linear-gradient(to left, var(--surface), transparent)" }}
        />
      </div>
    </section>
  );
}
