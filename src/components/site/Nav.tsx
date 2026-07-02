import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useRouterState } from "@tanstack/react-router";

const links = [
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/process", label: "Process" },
  { to: "/faq", label: "FAQ" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Only the home page has a dark video hero — light nav belongs there only.
  const light = pathname === "/" && !scrolled;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 pt-4 sm:px-6 sm:pt-5">
        {/* Logo pill */}
        <Link
          to="/"
          aria-label="Vantarra home"
          className={`group flex items-center gap-2.5 rounded-full py-2 pl-2 pr-4 backdrop-blur-xl transition-all ${
            light
              ? "border border-white/15 bg-white/10 text-white shadow-[0_10px_40px_-20px_rgba(0,0,0,0.5)]"
              : "border border-foreground/10 bg-background/90 text-foreground shadow-[0_10px_40px_-20px_rgba(17,24,39,0.25)]"
          }`}

        >
          <span
            aria-hidden
            className="grid h-8 w-8 place-items-center rounded-full transition-transform group-hover:rotate-[8deg]"
            style={{
              background:
                "conic-gradient(from 210deg at 50% 50%, #2563EB, #14B8A6, #2563EB)",
              boxShadow: light
                ? "inset 0 0 0 2px rgba(255,255,255,0.9)"
                : "inset 0 0 0 2px var(--background)",
            }}
          >
            <span
              aria-hidden
              className="h-2 w-2 rounded-full"
              style={{ background: light ? "rgba(255,255,255,0.95)" : "var(--background)" }}
            />
          </span>
          <span className="text-[14px] font-semibold tracking-[-0.01em]">Vantarra</span>
          <span
            className={`hidden text-[13px] font-normal tracking-wide sm:inline ${
              light ? "text-white/60" : "text-muted-foreground"
            }`}
          >
            Technologies
          </span>
        </Link>

        {/* Center pill nav */}
        <nav
          className={`hidden items-center gap-0.5 rounded-full p-1.5 backdrop-blur-xl md:flex ${
            light
              ? "border border-white/15 bg-white/10 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.5)]"
              : "border border-foreground/10 bg-background/90 shadow-[0_10px_40px_-20px_rgba(17,24,39,0.25)]"
          }`}

        >
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`relative rounded-full px-4 py-2 text-[13px] font-medium tracking-[-0.005em] transition-colors ${
                light
                  ? "text-white/80 hover:text-white data-[status=active]:bg-white/15 data-[status=active]:text-white data-[status=active]:ring-1 data-[status=active]:ring-inset data-[status=active]:ring-white/20"
                  : "text-foreground/75 hover:text-foreground data-[status=active]:bg-foreground data-[status=active]:text-background"
              }`}
            >
              {l.label}
            </Link>
          ))}

        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className={`group inline-flex items-center gap-2 rounded-full py-2.5 pl-5 pr-2.5 text-[13px] font-medium transition-all ${
              light
                ? "bg-white text-slate-900 hover:shadow-[0_18px_50px_-15px_rgba(255,255,255,0.6)]"
                : "bg-foreground text-background hover:shadow-[0_18px_50px_-15px_rgba(17,24,39,0.5)]"
            }`}
          >
            Start a project
            <span
              aria-hidden
              className={`grid h-7 w-7 place-items-center rounded-full transition-transform group-hover:translate-x-0.5 ${
                light ? "bg-slate-900 text-white" : "bg-background text-foreground"
              }`}
            >
              →
            </span>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-full backdrop-blur-xl md:hidden ${
            light
              ? "border border-white/20 bg-white/10 text-white"
              : "border border-border bg-card text-foreground"
          }`}
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-[5px]">
            <span
              className={`h-px w-5 transition-transform ${
                light ? "bg-white" : "bg-foreground"
              } ${open ? "translate-y-[3px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-5 transition-transform ${
                light ? "bg-white" : "bg-foreground"
              } ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mx-4 mt-3 overflow-hidden rounded-3xl border border-border bg-background/95 shadow-[0_30px_80px_-30px_rgba(17,24,39,0.4)] backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col p-2">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  onClick={() => setOpen(false)}
                  to={l.to}
                  className="block rounded-2xl px-4 py-3.5 text-[15px] font-medium text-foreground hover:bg-surface"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="p-2 pt-3">
              <Link
                onClick={() => setOpen(false)}
                to="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background"
              >
                Start a project <span aria-hidden>→</span>
              </Link>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
