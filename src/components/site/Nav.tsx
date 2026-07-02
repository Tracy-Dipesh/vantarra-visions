import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#technologies", label: "Stack" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "backdrop-blur-md" : ""
      }`}
      style={{
        backgroundColor: scrolled ? "color-mix(in oklab, var(--background) 78%, transparent)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      }}
    >
      <nav className="container-narrow flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Vantarra home">
          <span
            aria-hidden
            className="inline-block h-7 w-7 rounded-lg"
            style={{
              background:
                "conic-gradient(from 210deg at 50% 50%, var(--primary), var(--teal), var(--primary))",
              boxShadow: "inset 0 0 0 2px var(--background), 0 4px 12px -4px rgba(37,99,235,0.35)",
            }}
          />
          <span className="text-[15px] font-semibold tracking-tight">Vantarra</span>
          <span className="hidden text-[15px] text-muted-foreground sm:inline">Technologies</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm text-foreground/80 transition-colors hover:bg-surface hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a href="#contact" className="btn-primary">
            Start a project
            <span aria-hidden>→</span>
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card md:hidden"
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5">
            <span className="h-px w-4 bg-foreground" />
            <span className="h-px w-4 bg-foreground" />
          </div>
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <ul className="container-narrow flex flex-col py-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  onClick={() => setOpen(false)}
                  href={l.href}
                  className="block rounded-lg px-3 py-3 text-[15px] hover:bg-surface"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a onClick={() => setOpen(false)} href="#contact" className="btn-primary w-full">
                Start a project
              </a>
            </li>
          </ul>
        </div>
      )}
    </motion.header>
  );
}
