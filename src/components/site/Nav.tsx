import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overVideo = !scrolled;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "backdrop-blur-md" : ""}`}
      style={{
        backgroundColor: scrolled ? "color-mix(in oklab, var(--background) 78%, transparent)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      }}
    >
      <nav className="container-narrow flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Vantarra home">
          <span
            aria-hidden
            className="inline-block h-7 w-7 rounded-lg"
            style={{
              background:
                "conic-gradient(from 210deg at 50% 50%, var(--primary), var(--teal), var(--primary))",
              boxShadow: overVideo
                ? "inset 0 0 0 2px rgba(255,255,255,0.9), 0 4px 12px -4px rgba(0,0,0,0.4)"
                : "inset 0 0 0 2px var(--background), 0 4px 12px -4px rgba(37,99,235,0.35)",
            }}
          />
          <span className={`text-[15px] font-semibold tracking-tight ${overVideo ? "text-white" : ""}`}>
            Vantarra
          </span>
          <span
            className={`hidden text-[15px] sm:inline ${
              overVideo ? "text-white/70" : "text-muted-foreground"
            }`}
          >
            Technologies
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                  overVideo
                    ? "text-white/85 hover:bg-white/10 hover:text-white"
                    : "text-foreground/80 hover:bg-surface hover:text-foreground"
                }`}
                activeProps={{
                  className: overVideo ? "bg-white/15 text-white" : "bg-surface text-foreground",
                }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          {overVideo ? (
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-slate-900 transition-transform hover:-translate-y-0.5"
            >
              Start a project <span aria-hidden>→</span>
            </Link>
          ) : (
            <Link to="/contact" className="btn-primary">
              Start a project <span aria-hidden>→</span>
            </Link>
          )}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={`grid h-10 w-10 place-items-center rounded-full md:hidden ${
            overVideo ? "border border-white/30 bg-white/10 backdrop-blur" : "border border-border bg-card"
          }`}
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5">
            <span className={`h-px w-4 ${overVideo ? "bg-white" : "bg-foreground"}`} />
            <span className={`h-px w-4 ${overVideo ? "bg-white" : "bg-foreground"}`} />
          </div>
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <ul className="container-narrow flex flex-col py-3">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  onClick={() => setOpen(false)}
                  to={l.to}
                  className="block rounded-lg px-3 py-3 text-[15px] hover:bg-surface"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link onClick={() => setOpen(false)} to="/contact" className="btn-primary w-full">
                Start a project
              </Link>
            </li>
          </ul>
        </div>
      )}
    </motion.header>
  );
}
