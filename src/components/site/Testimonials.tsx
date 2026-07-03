import { motion } from "framer-motion";
import { Star } from "lucide-react";

const items = [
  { quote: "Vantarra shipped the site we'd been trying to build for two years — in nine weeks. It moved the needle on every metric we track.", name: "Sara Lindqvist", role: "Head of Marketing, Northwind", initials: "SL", tint: "#EEF2FF" },
  { quote: "By far the most senior team we've worked with. They challenge assumptions instead of just executing tickets.", name: "Amir Rahimi", role: "CTO, Lumen Labs", initials: "AR", tint: "#F0FDFA" },
  { quote: "The rare partner who takes performance and accessibility as seriously as we do. Highly recommend.", name: "Elena Bruno", role: "VP Product, Atlas Capital", initials: "EB", tint: "#F5F3FF" },
  { quote: "Design that looks like our brand, not a template. Engineering that scaled to Series B with zero rewrites.", name: "Kenji Watanabe", role: "Founder, Orbit CRM", initials: "KW", tint: "#ECFDF5" },
  { quote: "Working with Vantarra felt like adding a senior product team overnight.", name: "Naomi Clarke", role: "COO, Kaya Studios", initials: "NC", tint: "#FDF2F8" },
];

function Card({ t }: { t: (typeof items)[number] }) {
  return (
    <figure className="flex w-[360px] shrink-0 flex-col justify-between rounded-2xl border border-border bg-card p-7 sm:w-[440px]">
      <div>
        <div className="flex gap-0.5" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
          ))}
        </div>
        <blockquote className="mt-5 text-[17px] leading-relaxed text-foreground">
          "{t.quote}"
        </blockquote>
      </div>
      <figcaption className="mt-8 flex items-center gap-3">
        <span
          className="grid h-11 w-11 place-items-center rounded-full text-sm font-semibold"
          style={{ background: t.tint, color: "var(--foreground)" }}
        >
          {t.initials}
        </span>
        <div>
          <div className="text-sm font-medium">{t.name}</div>
          <div className="text-xs text-muted-foreground">{t.role}</div>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-surface/60 py-28 sm:py-36">
      <div className="container-narrow">
        <div className="max-w-2xl">
          <span className="eyebrow">Testimonials</span>
          <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            Words from the teams we've built with.
          </h2>
        </div>
      </div>

      {/* Mobile: native touch-swipe carousel with snap */}
      <div className="relative mt-14 md:hidden">
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {items.map((t, i) => (
            <div key={i} className="snap-center shrink-0">
              <Card t={t} />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: auto-scrolling marquee */}
      <div className="relative mt-14 hidden overflow-hidden md:block">
        <motion.div
          className="flex gap-6 pl-6 pr-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 45, ease: "linear", repeat: Infinity }}
        >
          {[...items, ...items].map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </motion.div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24" style={{ background: "linear-gradient(to right, var(--surface), transparent)" }} />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24" style={{ background: "linear-gradient(to left, var(--surface), transparent)" }} />
      </div>
    </section>
  );
}
