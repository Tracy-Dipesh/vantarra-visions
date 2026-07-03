import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [sub, setSub] = useState(false);

  return (
    <footer className="relative overflow-hidden border-t border-border bg-foreground text-background">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #2563EB, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 right-0 h-[500px] w-[500px] rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #14B8A6, transparent 70%)" }}
      />

      <div className="container-narrow relative py-20">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden
                className="inline-block h-7 w-7 rounded-lg"
                style={{
                  background: "conic-gradient(from 210deg at 50% 50%, #2563EB, #14B8A6, #2563EB)",
                }}
              />
              <span className="text-[15px] font-semibold tracking-tight">Vantarra Technologies</span>
            </div>
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-background/70">
              A small studio building high-performance websites, apps, and custom software for teams that care what they ship.
            </p>
          </div>

          {[
            { title: "Navigation", links: [["Work", "#work"], ["Services", "#services"], ["Process", "#process"], ["FAQ", "#faq"]] },
            { title: "Services", links: [["Websites", "#services"], ["SaaS", "#services"], ["Mobile", "#services"], ["AI", "#services"]] },
            { title: "Company", links: [["About", "/about"], ["Portfolio", "/work"], ["Contact", "/contact"], ["Careers", "/careers"]] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-xs uppercase tracking-widest text-background/50">{col.title}</h4>
              <ul className="mt-5 space-y-3">
                {col.links.map(([l, h]) => (
                  <li key={l}>
                    <a href={h} className="text-[15px] text-background/90 hover:text-background">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-xs uppercase tracking-widest text-background/50">Newsletter</h4>
            <p className="mt-5 text-[15px] text-background/80">
              One short email a month — new work, tools, and ideas.
            </p>
            <form
              onSubmit={(e) => { e.preventDefault(); if (email) setSub(true); }}
              className="mt-5 flex items-center gap-2 rounded-full border border-background/20 bg-background/5 p-1 pl-4 backdrop-blur"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-background/40"
              />
              <button
                type="submit"
                className="rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground transition-transform hover:-translate-y-0.5"
              >
                {sub ? "Subscribed" : "Subscribe"}
              </button>
            </form>
            <div className="mt-8 flex gap-2">
              {["Tw", "In", "Gh", "Dr"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="grid h-9 w-9 place-items-center rounded-full border border-background/20 text-xs text-background/80 hover:bg-background/10"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-background/10 pt-8 text-sm text-background/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Vantarra Technologies. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-background">Privacy</a>
            <a href="/terms" className="hover:text-background">Terms</a>
            <a href="mailto:hello@vantarra.tech" className="hover:text-background">hello@vantarra.tech</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
