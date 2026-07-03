import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { TrustBar } from "@/components/site/TrustBar";
import { Testimonials } from "@/components/site/Testimonials";
import { Footer } from "@/components/site/Footer";
import { projects } from "@/lib/projects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Vantarra Technologies — Web Development, Custom Software & Cybersecurity Company",
      },
      {
        name: "description",
        content:
          "Vantarra Technologies builds high-performance websites, custom software, mobile apps, e-commerce stores, SaaS platforms, and cybersecurity solutions. Trusted web development and digital agency for startups and enterprises.",
      },
      {
        property: "og:title",
        content: "Vantarra Technologies — Web Development, Software & Cybersecurity",
      },
      {
        property: "og:description",
        content:
          "Premium web development, custom software, mobile apps, SaaS, e-commerce, AI and cybersecurity — engineered for growth.",
      },
      { property: "og:url", content: "https://vantarra.com/" },
      { name: "twitter:title", content: "Vantarra Technologies — Web & Software Development" },
      {
        name: "twitter:description",
        content:
          "Websites, custom software, mobile apps, e-commerce, SaaS, AI & cybersecurity for ambitious teams.",
      },
    ],
    links: [{ rel: "canonical", href: "https://vantarra.com/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Vantarra Technologies",
          description:
            "Web development, custom software, mobile app development, e-commerce, SaaS, AI and cybersecurity services.",
          areaServed: "Worldwide",
          serviceType: [
            "Web Development",
            "Custom Software Development",
            "Mobile App Development",
            "E-commerce Development",
            "SaaS Development",
            "Cybersecurity Services",
            "UI/UX Design",
            "Cloud & DevOps",
            "AI & Automation",
            "Digital Marketing & SEO",
          ],
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  const featured = projects.slice(0, 3);
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TrustBar />

        {/* Featured work teaser */}
        <section className="container-narrow py-16 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="eyebrow">Featured work</span>
              <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                A few things we're proud of.
              </h2>
            </div>
            <Link to="/work" className="btn-ghost">
              View all work <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <Link
                  to="/work/$slug"
                  params={{ slug: p.slug }}
                  className="group block"
                >
                  <div
                    className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-muted transition-transform group-hover:-translate-y-1"
                    style={p.hero ? undefined : { background: p.cover }}
                  >
                    {p.hero ? (
                      <>
                        <img
                          src={p.hero}
                          alt={`${p.name} — ${p.industry}`}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-contain object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                        />
                        <div
                          aria-hidden
                          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
                        />
                        <div className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest text-white backdrop-blur">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          </span>
                          Live
                        </div>
                        <div className="absolute inset-x-5 bottom-5 text-white">
                          <div className="text-[10px] font-medium uppercase tracking-widest text-white/70">
                            {p.industry}
                          </div>
                          <div className="mt-1 text-lg font-semibold leading-tight">{p.name}</div>
                        </div>
                      </>
                    ) : (
                      <div className="absolute inset-6 rounded-xl bg-white/70 p-5 backdrop-blur">
                        <div className="h-2 w-16 rounded bg-primary/70" />
                        <div className="mt-3 h-4 w-3/4 rounded bg-foreground/80" />
                        <div className="mt-2 h-4 w-1/2 rounded bg-foreground/70" />
                      </div>
                    )}
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-muted-foreground">
                        {p.industry}
                      </div>
                      <div className="mt-1 text-lg font-semibold">{p.name}</div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
        <SectionDivider label="Services" />

        {/* Services quick nav */}
        <section className="bg-surface/40 py-16 sm:py-24">
          <div className="container-narrow">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
              <div>
                <span className="eyebrow">Services</span>
                <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                  End-to-end product work, from one senior team.
                </h2>
                <p className="mt-6 max-w-md text-muted-foreground">
                  Websites, apps, e-commerce, SaaS, ERP — twelve disciplines under
                  one roof, led by the people building them.
                </p>
                <Link to="/services" className="btn-primary mt-8">
                  Explore services <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2">
                {[
                  "Custom websites",
                  "Full-stack development",
                  "E-commerce",
                  "SaaS platforms",
                  "Mobile apps",
                  "ERP & CRM",
                  "UI/UX design",
                  "AI integration",
                ].map((s) => (
                  <li
                    key={s}
                    className="rounded-xl border border-border bg-card px-5 py-4 text-[15px]"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <SectionDivider label="Words" />

        <Testimonials />

        <SectionDivider label="Let's talk" />

        {/* Final CTA */}
        <section className="container-narrow py-16 sm:py-20">
          <div
            className="relative overflow-hidden rounded-3xl border border-border p-10 sm:p-16"
            style={{
              background:
                "radial-gradient(600px 300px at 20% 20%, oklch(0.94 0.03 240 / 0.55), transparent 60%), radial-gradient(500px 300px at 80% 80%, oklch(0.94 0.05 190 / 0.55), transparent 60%), var(--card)",
            }}
          >
            <div className="max-w-2xl">
              <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                Let's build something worth shipping.
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Tell us about your project. We'll get back with a thoughtful reply — never a generic pitch deck.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-primary">
                  Start a project <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/about" className="btn-ghost">
                  Meet the team
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function SectionDivider({ label }: { label: string }) {
  return (
    <div aria-hidden className="container-narrow">
      <div className="flex items-center gap-4 py-2 sm:py-3">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-border" />
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground backdrop-blur">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{
              background:
                "conic-gradient(from 210deg at 50% 50%, #2563EB, #14B8A6, #2563EB)",
            }}
          />
          {label}
        </span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-border to-border" />
      </div>
    </div>
  );
}
