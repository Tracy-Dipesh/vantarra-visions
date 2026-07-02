import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { projects } from "@/lib/projects";
import type { MouseEvent } from "react";

function TiltCard({ index, cover, name, industry }: { index: number; cover: string; name: string; industry: string }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 20 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", perspective: 1200 }}
      className="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-2xl border border-border shadow-[0_20px_60px_-30px_rgba(17,24,39,0.35)]"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.6 }}
    >
      <div className="absolute inset-0" style={{ background: cover }} />
      <div className="absolute inset-6 rounded-xl border border-white/60 bg-white/40 backdrop-blur-sm" style={{ transform: "translateZ(30px)" }} />
      <div className="absolute inset-x-6 bottom-6 rounded-xl bg-white/85 p-5 backdrop-blur" style={{ transform: "translateZ(50px)" }}>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">{industry}</div>
        <div className="mt-1 text-lg font-semibold">{name}</div>
      </div>
      <div className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full bg-white/80 text-foreground opacity-0 transition-opacity group-hover:opacity-100" style={{ transform: "translateZ(50px)" }}>
        ↗
      </div>
    </motion.div>
  );
}

export function Portfolio3D() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-surface/50 py-28 sm:py-36">
      <div className="container-narrow">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="eyebrow">Gallery</span>
            <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              A closer look, from every angle.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Hover any card. Each one tilts with your cursor — a small taste of the
            care we put into every interaction.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 6).map((p, i) => (
            <TiltCard key={p.slug} index={i} cover={p.cover} name={p.name} industry={p.industry} />
          ))}
        </div>
      </div>
    </section>
  );
}
