import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { ArrowRight, Mail } from "lucide-react";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Vantarra Technologies" },
      {
        name: "description",
        content:
          "Vantarra Technologies is not currently hiring. We keep an open list for future roles in design, engineering, and cybersecurity — say hello and we'll be in touch when a role opens.",
      },
      { property: "og:title", content: "Careers — Vantarra Technologies" },
      {
        property: "og:description",
        content:
          "We're not hiring right now, but we keep an open list for future roles.",
      },
      { property: "og:url", content: "https://vantarra.com/careers" },
      { name: "robots", content: "index,follow" },
    ],
    links: [{ rel: "canonical", href: "https://vantarra.com/careers" }],
  }),
  component: CareersPage,
});

function CareersPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow="Careers"
          title="We're not hiring right now."
          intro="Vantarra is a small studio and we grow slowly on purpose. There are no open roles at the moment — but we keep a short list of people we'd love to work with when the next seat opens."
        />

        <section className="container-narrow pb-24">
          <div className="mx-auto max-w-3xl space-y-8">
            <div
              className="relative overflow-hidden rounded-3xl border border-border p-10 sm:p-12"
              style={{
                background:
                  "radial-gradient(600px 300px at 20% 20%, oklch(0.94 0.03 240 / 0.55), transparent 60%), radial-gradient(500px 300px at 80% 80%, oklch(0.94 0.05 190 / 0.55), transparent 60%), var(--card)",
              }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-500" />
                No open roles
              </span>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">
                Stay on our radar.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                Send a short note about what you do and a few links to your best
                work. We read every message and reach out when a role opens that
                matches. No auto-reply, no black hole.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="mailto:careers@vantarra.tech" className="btn-primary">
                  <Mail className="h-4 w-4" /> careers@vantarra.tech
                </a>
                <Link to="/contact" className="btn-ghost">
                  Or send a project instead <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { title: "Design", body: "Product, brand, motion." },
                { title: "Engineering", body: "Web, mobile, backend, AI." },
                { title: "Security", body: "Offensive, defensive, GRC." },
              ].map((c) => (
                <div key={c.title} className="rounded-2xl border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold">{c.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
                </div>
              ))}
            </div>

            <p className="text-center text-xs text-muted-foreground">
              This page is updated as our hiring status changes. Last reviewed July 2026.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
