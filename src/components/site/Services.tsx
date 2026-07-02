import { motion } from "framer-motion";
import {
  Code2, Layers, ShoppingBag, Cloud, Smartphone, Boxes,
  Palette, PlugZap, Sparkles, Wrench, Search, Server,
} from "lucide-react";

const services = [
  { icon: Code2, title: "Custom Websites", desc: "Editorial marketing sites engineered for speed, SEO, and easy editing.", tech: ["Next.js", "Tailwind", "Sanity"], benefit: "Ship a site your team is actually proud to send." },
  { icon: Layers, title: "Full-Stack Development", desc: "End-to-end product work — from schema to shipping.", tech: ["TypeScript", "Node", "Postgres"], benefit: "One team, from database to design." },
  { icon: ShoppingBag, title: "E-commerce", desc: "Storefronts and checkouts tuned for conversion.", tech: ["Shopify", "Stripe", "Hydrogen"], benefit: "Fewer clicks. More checkouts." },
  { icon: Boxes, title: "SaaS Platforms", desc: "Multi-tenant apps with auth, billing, and admin done right.", tech: ["Next.js", "tRPC", "Prisma"], benefit: "A product foundation you can scale on." },
  { icon: Smartphone, title: "Mobile Apps", desc: "Cross-platform apps that feel native on both stores.", tech: ["React Native", "Expo", "Supabase"], benefit: "One codebase, two premium apps." },
  { icon: Server, title: "ERP & CRM Systems", desc: "Internal tools that fit your workflow, not the other way around.", tech: ["React", "NestJS", "Postgres"], benefit: "Software that finally works like you do." },
  { icon: Palette, title: "UI/UX Design", desc: "Product design that raises the bar without overengineering it.", tech: ["Figma", "Framer", "Design tokens"], benefit: "Interfaces users actually enjoy." },
  { icon: PlugZap, title: "API Development", desc: "Well-typed APIs, documented and tested from day one.", tech: ["tRPC", "GraphQL", "OpenAPI"], benefit: "APIs your future engineers won't hate." },
  { icon: Sparkles, title: "AI Integration", desc: "Practical AI features — chat, search, drafting, automation.", tech: ["OpenAI", "Vercel AI", "Embeddings"], benefit: "AI that solves a real job, not a demo." },
  { icon: Wrench, title: "Website Maintenance", desc: "Ongoing improvements, monitoring, and content updates.", tech: ["Sentry", "Vercel", "Playwright"], benefit: "Someone senior on-call for your site." },
  { icon: Search, title: "SEO Optimization", desc: "Technical SEO, content structure, and Core Web Vitals.", tech: ["Lighthouse", "Schema.org", "Ahrefs"], benefit: "Rank for what you actually sell." },
  { icon: Cloud, title: "Cloud Deployment", desc: "Reliable infra on Vercel, AWS, or Cloudflare.", tech: ["Vercel", "AWS", "Cloudflare"], benefit: "Deploy on Friday. Sleep on Saturday." },
];

export function Services() {
  return (
    <section id="services" className="relative border-t border-border bg-surface/40 py-28 sm:py-36">
      <div className="container-narrow">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="eyebrow">Services</span>
            <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              Twelve disciplines. One senior team.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            We take on the whole product — strategy, design, engineering, and the
            unsexy stuff nobody talks about but every launch needs.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.05 }}
                className="group relative flex flex-col rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_60px_-20px_rgba(17,24,39,0.15)]"
              >
                <div
                  aria-hidden
                  className="grid h-11 w-11 place-items-center rounded-xl transition-transform group-hover:scale-105"
                  style={{
                    background: "linear-gradient(135deg, color-mix(in oklab, var(--primary) 12%, white), color-mix(in oklab, var(--teal) 10%, white))",
                    border: "1px solid var(--border)",
                  }}
                >
                  <Icon className="h-5 w-5 text-primary" strokeWidth={1.75} />
                </div>
                <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{s.desc}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {s.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-5 text-sm">
                  <span className="text-foreground/80">{s.benefit}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
