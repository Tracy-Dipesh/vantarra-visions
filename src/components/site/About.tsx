import { motion } from "framer-motion";
import studio from "@/assets/studio.jpg";

export function About() {
  return (
    <section id="about" className="container-narrow py-28 sm:py-36">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border bg-surface">
            <img
              src={studio}
              alt="A workspace with laptop, notebook and design books"
              width={1400}
              height={1000}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute left-6 right-6 top-6 flex items-center justify-between">
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium backdrop-blur">
                The studio · 2026
              </span>
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs text-foreground/70 backdrop-blur">
                Vantarra HQ
              </span>
            </div>
          </div>
        </motion.div>


        <div className="flex flex-col justify-center">
          <span className="eyebrow">About</span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            A small studio for teams that care what they ship.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-8 space-y-6 text-[17px] leading-relaxed text-muted-foreground"
          >
            <p>
              Vantarra is a compact team of designers and engineers. We partner with
              founders and product teams to build websites, apps, and internal tools
              that feel — and perform — like premium products.
            </p>
            <p>
              We keep the studio small on purpose. Every project is led by a senior
              designer and engineer from day one. No account layers. No handoffs. Just
              the people doing the work, talking to you.
            </p>
          </motion.div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-3">
            {[
              ["Founded", "2019"],
              ["Team", "12 people"],
              ["Based", "Remote-first"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs uppercase tracking-widest text-muted-foreground">{k}</dt>
                <dd className="mt-1 text-lg font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
