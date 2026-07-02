import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  { q: "How long does a typical project take?", a: "Most marketing sites ship in 6–10 weeks. Product work runs 12–20 weeks for v1, then continues in monthly cycles." },
  { q: "What does a project cost?", a: "Marketing sites start at $25k. Product work typically ranges $60k–$250k depending on scope. We give a fixed proposal after a discovery call." },
  { q: "Do you work with existing codebases?", a: "Yes. About a third of our work is picking up existing products — auditing, stabilizing, and taking them to the next level." },
  { q: "Who owns the code?", a: "You do. We hand over a clean repo, documentation, and a proper handover call on day one." },
  { q: "Do you offer ongoing support?", a: "Yes — most clients continue with a monthly retainer for improvements, monitoring, and content updates." },
  { q: "Where are you based?", a: "We're remote-first with the team spread across four timezones. We overlap with EU and US hours." },
];

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className="text-lg font-medium">{q}</span>
        <span
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border transition-transform"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
        >
          <Plus className="h-4 w-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-16 text-[15px] leading-relaxed text-muted-foreground">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="container-narrow py-28 sm:py-36">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <div>
          <span className="eyebrow">FAQ</span>
          <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            The questions we hear most.
          </h2>
          <p className="mt-6 text-muted-foreground">
            Don't see yours? <a href="#contact" className="text-foreground underline underline-offset-4">Ask us directly.</a>
          </p>
        </div>
        <div className="border-t border-border">
          {faqs.map((f) => <Item key={f.q} {...f} />)}
        </div>
      </div>
    </section>
  );
}
