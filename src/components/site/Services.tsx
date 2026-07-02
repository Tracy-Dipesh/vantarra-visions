import { motion } from "framer-motion";
import {
  Code2, Layers, ShoppingBag, Cloud, Smartphone, Boxes,
  Palette, PlugZap, Sparkles, Wrench, Search, Server,
  Megaphone, LineChart, Share2, PenTool, Mail, ShieldCheck, Bot,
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
  { icon: Bot, title: "AI Automations", desc: "Custom agents and workflows that take manual work off your team — lead routing, support triage, reporting, and internal ops.", tech: ["n8n", "LangChain", "Zapier"], benefit: "Hours back every week, on autopilot." },
  { icon: Wrench, title: "Website Maintenance", desc: "Ongoing improvements, monitoring, and content updates.", tech: ["Sentry", "Vercel", "Playwright"], benefit: "Someone senior on-call for your site." },
  { icon: Search, title: "SEO Optimization", desc: "Technical SEO, content structure, and Core Web Vitals.", tech: ["Lighthouse", "Schema.org", "Ahrefs"], benefit: "Rank for what you actually sell." },
  { icon: Cloud, title: "Cloud Deployment", desc: "Reliable infra on Vercel, AWS, or Cloudflare.", tech: ["Vercel", "AWS", "Cloudflare"], benefit: "Deploy on Friday. Sleep on Saturday." },
  { icon: Megaphone, title: "Digital Marketing", desc: "Full-funnel growth — paid, organic, lifecycle — measured end to end.", tech: ["Google Ads", "Meta Ads", "GA4"], benefit: "Marketing that ties spend to revenue." },
  { icon: LineChart, title: "Performance Marketing", desc: "Paid acquisition across search, social, and programmatic — built to scale.", tech: ["Google Ads", "LinkedIn", "TikTok"], benefit: "Lower CAC, higher ROAS, every month." },
  { icon: Share2, title: "Social Media Management", desc: "Editorial calendars, creative production, and community that compounds.", tech: ["Instagram", "LinkedIn", "X"], benefit: "A feed that looks like your brand, not a template." },
  { icon: PenTool, title: "Content & Branding", desc: "Brand systems, copy, and content that sound like you — and convert.", tech: ["Brand kit", "Notion", "Webflow"], benefit: "A story worth clicking on." },
  { icon: Mail, title: "Email & Lifecycle", desc: "Onboarding, nurture, and retention flows that keep customers around.", tech: ["Klaviyo", "Resend", "Customer.io"], benefit: "Revenue from customers you already earned." },
  { icon: ShieldCheck, title: "Analytics & CRO", desc: "Tracking, dashboards, and experiments that make growth decisions obvious.", tech: ["GA4", "PostHog", "Segment"], benefit: "Decisions backed by data, not vibes." },
];


export function Services() {
  return (
    <section id="services" className="relative border-t border-border bg-surface/40 py-24 sm:py-28">
      <div className="container-narrow">
        <p className="max-w-2xl text-[17px] leading-relaxed text-muted-foreground sm:text-lg">
          We take on the whole product — strategy, design, engineering, and the
          unsexy stuff nobody talks about but every launch needs.
        </p>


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
