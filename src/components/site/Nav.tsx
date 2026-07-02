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

function LogoMark({ light }: { light: boolean }) {
  return (
    <span
      aria-hidden
      className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-[14px]"
      style={{
        background: light
          ? "linear-gradient(140deg, rgba(255,255,255,0.28), rgba(255,255,255,0.04))"
          : "linear-gradient(140deg, #0A0F1E 0%, #131C33 100%)",
        boxShadow: light
          ? "inset 0 1px 0 rgba(255,255,255,0.5), inset 0 0 0 1px rgba(255,255,255,0.18), 0 8px 24px -12px rgba(0,0,0,0.5)"
          : "inset 0 1px 0 rgba(255,255,255,0.08), inset 0 0 0 1px rgba(255,255,255,0.05), 0 8px 24px -12px rgba(15,23,42,0.35)",
      }}
    >
      {/* rotating conic aura */}
      <motion.span
        aria-hidden
        className="absolute -inset-6 opacity-80 blur-[12px]"
        style={{
          background:
            "conic-gradient(from 0deg at 50% 50%, rgba(56,189,248,0.55), rgba(20,184,166,0.35), rgba(37,99,235,0.55), rgba(56,189,248,0.55))",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 18, ease: "linear", repeat: Infinity }}
      />
      {/* inner plate */}
      <span
        className="absolute inset-[3px] rounded-[11px]"
        style={{
          background: light
            ? "linear-gradient(160deg, rgba(15,23,42,0.85), rgba(15,23,42,0.6))"
            : "linear-gradient(160deg, #0B1226, #0F172A)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -1px 0 rgba(0,0,0,0.3)",
        }}
      />
      <svg viewBox="0 0 28 28" className="relative h-[22px] w-[22px]">
        <defs>
          <linearGradient id="vgrad2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="50%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#5EEAD4" />
          </linearGradient>
          <linearGradient id="vgrad3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* main V wedge */}
        <path
          d="M4 5.5 L13 22.5 c0.4 0.75 1.5 0.75 1.9 0 L24 5.5"
          fill="none"
          stroke="url(#vgrad2)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* highlight stroke */}
        <path
          d="M4 5.5 L13 22.5"
          fill="none"
          stroke="url(#vgrad3)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* accent orb */}
        <circle cx="23" cy="6.4" r="1.7" fill="#14B8A6" />
        <circle cx="23" cy="6.4" r="1.7" fill="none" stroke="#5EEAD4" strokeOpacity="0.4" strokeWidth="0.6" />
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

  const pillBase = "backdrop-blur-2xl transition-all duration-500 ease-out";
  const pillLight =
    "border border-white/15 bg-white/[0.08] shadow-[0_20px_60px_-30px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.22)]";
  const pillDark =
    "border border-black/[0.06] bg-white/85 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.28),inset_0_1px_0_rgba(255,255,255,0.9)]";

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
          aria-label="Vantarra Technologies — home"
          className={`group flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 ${pillBase} ${
            light ? pillLight + " text-white" : pillDark + " text-foreground"
          }`}
        >
          <LogoMark light={light} />
          <span className="flex items-baseline gap-2 leading-none">
            <span className="text-[15px] font-semibold tracking-[-0.025em]">
              Vantarra
            </span>
            <span
              aria-hidden
              className={`hidden h-3 w-px sm:inline-block ${
                light ? "bg-white/25" : "bg-foreground/15"
              }`}
            />
            <span
              className={`hidden text-[10px] font-medium uppercase tracking-[0.22em] sm:inline ${
                light ? "text-white/60" : "text-muted-foreground"
              }`}
            >
              Tech
            </span>
          </span>
        </Link>

        {/* Center pill nav */}
        <nav
          className={`hidden items-center gap-0.5 rounded-full p-1 md:flex ${pillBase} ${
            light ? pillLight : pillDark
          }`}
        >
          {links.map((l, i) => {
            const active = pathname.startsWith(l.to);
            return (
              <div key={l.to} className="flex items-center">
                {i > 0 && (
                  <span
                    aria-hidden
                    className={`h-3 w-px ${
                      light ? "bg-white/10" : "bg-foreground/8"
                    }`}
                  />
                )}
                <Link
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
                        light
                          ? "bg-white shadow-[0_6px_20px_-8px_rgba(255,255,255,0.7)]"
                          : "bg-foreground shadow-[0_6px_20px_-8px_rgba(15,23,42,0.6)]"
                      }`}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{l.label}</span>
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Right side: status + CTA */}
        <div className="hidden items-center gap-2 md:flex">
          {/* Availability chip */}
          <div
            className={`flex items-center gap-2 rounded-full px-3 py-2 text-[11px] font-medium uppercase tracking-[0.14em] ${pillBase} ${
              light
                ? "border border-white/15 bg-white/[0.06] text-white/80"
                : "border border-black/[0.06] bg-white/80 text-muted-foreground"
            }`}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            Booking Q3
          </div>

          {/* CTA */}
          <Link
            to="/contact"
            className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full py-2 pl-4 pr-2 text-[13px] font-medium transition-all ${
              light
                ? "border border-white/20 bg-white text-slate-900 shadow-[0_15px_45px_-20px_rgba(255,255,255,0.7)] hover:shadow-[0_20px_60px_-15px_rgba(255,255,255,0.85)]"
                : "border border-black/[0.06] bg-foreground text-background shadow-[0_15px_45px_-20px_rgba(15,23,42,0.6)] hover:shadow-[0_22px_55px_-15px_rgba(15,23,42,0.75)]"
            }`}
          >
            {/* shimmer */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_40%,rgba(255,255,255,0.35)_50%,transparent_60%)] transition-transform duration-700 group-hover:translate-x-full"
            />
            <span className="relative z-10">Start a project</span>
            <span
              aria-hidden
              className={`relative z-10 grid h-7 w-7 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 ${
                light ? "bg-slate-900 text-white" : "bg-background text-foreground"
              }`}
            >
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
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
