import { motion } from "framer-motion";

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
          <div
            className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl"
            style={{
              background:
                "linear-gradient(135deg, #EEF2FF 0%, #E0F2FE 60%, #F0FDFA 100%)",
            }}
          >
            <div className="absolute inset-6 rounded-2xl border border-white/60 bg-white/40 backdrop-blur-sm" />
            <div className="absolute bottom-8 left-8 right-8 space-y-2">
              <div className="h-2 w-16 rounded-full bg-primary/70" />
              <div className="h-8 w-3/4 rounded-lg bg-foreground/10" />
              <div className="h-8 w-1/2 rounded-lg bg-foreground/10" />
              <div className="mt-6 flex gap-2">
                <span className="h-8 w-24 rounded-full bg-white/80" />
                <span className="h-8 w-8 rounded-full bg-primary" />
              </div>
            </div>
            <div className="absolute left-8 right-8 top-8 flex items-center justify-between">
              <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium">
                Case study · 04
              </span>
              <span className="text-xs text-foreground/60">Vantarra Studio</span>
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
