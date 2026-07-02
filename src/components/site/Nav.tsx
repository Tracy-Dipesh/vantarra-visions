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

function Monogram({ light }: { light: boolean }) {
  // Bespoke V mark — sharp geometric wedge with an accent spark
  return (
    <span
      aria-hidden
      className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-[12px]"
      style={{
        background: light
          ? "linear-gradient(140deg, rgba(255,255,255,0.22), rgba(255,255,255,0.06))"
          : "linear-gradient(140deg, #0B1220, #111827)",
        boxShadow: light
          ? "inset 0 1px 0 rgba(255,255,255,0.35), inset 0 0 0 1px rgba(255,255,255,0.18)"
          : "inset 0 1px 0 rgba(255,255,255,0.06), inset 0 0 0 1px rgba(255,255,255,0.04)",
      }}
    >
      {/* animated conic accent */}
      <span
        aria-hidden
        className="absolute -inset-4 opacity-70 blur-[10px]"
        style={{
          background:
            "conic-gradient(from 140deg at 50% 50%, rgba(37,99,235,0.55), rgba(20,184,166,0.35), rgba(37,99,235,0) 60%)",
        }}
      />
      <svg viewBox="0 0 24 24" className="relative h-5 w-5">
        <defs>
          <linearGradient id="vgrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="55%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#5EEAD4" />
          </linearGradient>
        </defs>
        <path
          d="M3.5 4.2 L11.2 20 c0.35 0.72 1.4 0.72 1.75 0 L20.5 4.2"
          fill="none"
          stroke="url(#vgrad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="19.5" cy="5.2" r="1.35" fill="#14B8A6" />
      </svg>
    </span>
  );
}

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

  const light = pathname === "/" && !scrolled;

  const pillBase =
    "backdrop-blur-2xl transition-all duration-500 ease-out";
  const pillLight =
    "border border-white/15 bg-white/8 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.18)]";
  const pillDark =
    "border border-black/[0.06] bg-white/85 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.25),inset_0_1px_0_rgba(255,255,255,0.9)]";

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 pt-4 sm:px-6 sm:pt-5">
        {/* Logo pill */}
        <Link
          to="/"
          aria-label="Vantarra home"
          className={`group flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 ${pillBase} ${
            light ? pillLight + " text-white" : pillDark + " text-foreground"
          }`}
        >
          <Monogram light={light} />
          <span className="flex flex-col leading-none">
            <span className="text-[14px] font-semibold tracking-[-0.02em]">
              Vantarra
            </span>
            <span
              className={`mt-0.5 text-[9.5px] font-medium uppercase tracking-[0.18em] ${
                light ? "text-white/55" : "text-muted-foreground"
              }`}
            >
              Technologies
            </span>
          </span>
        </Link>

        {/* Center pill nav */}
        <nav
          className={`hidden items-center gap-0.5 rounded-full p-1 md:flex ${pillBase} ${
            light ? pillLight : pillDark
          }`}
        >
          {links.map((l) => {
            const active = pathname.startsWith(l.to);
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative rounded-full px-4 py-2 text-[13px] font-medium tracking-[-0.005em] transition-colors ${
                  light
                    ? active
                      ? "text-slate-900"
                      : "text-white/75 hover:text-white"
                    : active
                    ? "text-background"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className={`absolute inset-0 -z-0 rounded-full ${
                      light ? "bg-white" : "bg-foreground"
                    }`}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{l.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full py-2 pl-4 pr-2 text-[13px] font-medium ${pillBase} ${
              light
                ? "border border-white/25 bg-white text-slate-900 shadow-[0_15px_45px_-20px_rgba(255,255,255,0.7)]"
                : "border border-black/[0.06] bg-foreground text-background shadow-[0_15px_45px_-20px_rgba(15,23,42,0.6)]"
            }`}
          >
            <span
              className="relative z-10 flex items-center gap-1.5"
            >
              <span
                aria-hidden
                className={`inline-block h-1.5 w-1.5 rounded-full ${
                  light ? "bg-emerald-500" : "bg-emerald-400"
                } animate-pulse`}
              />
              Start a project
            </span>
            <span
              aria-hidden
              className={`relative z-10 grid h-7 w-7 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 ${
                light ? "bg-slate-900 text-white" : "bg-background text-foreground"
              }`}
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10" />
                <path d="M9 4l4 4-4 4" />
              </svg>
            </span>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-full md:hidden ${pillBase} ${
            light ? pillLight + " text-white" : pillDark + " text-foreground"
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
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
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
