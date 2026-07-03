import { Check, Minus, X } from "lucide-react";

const rows: Array<[string, "no" | "some" | "yes", "no" | "some" | "yes", "no" | "some" | "yes"]> = [
  ["Direct communication with the team", "yes", "no", "yes"],
  ["Performance-first engineering", "some", "some", "yes"],
  ["SEO baked in from day one", "no", "some", "yes"],
  ["Built to scale beyond MVP", "no", "some", "yes"],
  ["Long-term support", "no", "yes", "yes"],
  ["Modern, tested code", "some", "some", "yes"],
  ["Security best practices", "no", "some", "yes"],
  ["Clear documentation", "no", "some", "yes"],
  ["Proactive maintenance", "no", "some", "yes"],
];

function Cell({ v }: { v: "no" | "some" | "yes" }) {
  if (v === "yes") return <Check className="h-5 w-5 text-success" strokeWidth={2.25} />;
  if (v === "some") return <Minus className="h-5 w-5 text-muted-foreground" />;
  return <X className="h-5 w-5 text-muted-foreground/50" />;
}

export function Compare() {
  return (
    <section className="container-narrow py-28 sm:py-36">
      <div className="max-w-2xl">
        <span className="eyebrow">Why Vantarra</span>
        <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
          The right partner, honestly compared.
        </h2>
      </div>

      <div className="mt-12 -mx-6 overflow-x-auto sm:mx-0">
        <div className="min-w-[640px] overflow-hidden rounded-2xl border border-border bg-card sm:min-w-0">
          <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] border-b border-border bg-surface/60 text-sm">
            <div className="px-4 py-5 font-medium sm:px-6">Compare</div>
            <div className="px-3 py-5 text-center font-medium text-muted-foreground sm:px-6">Freelancer</div>
            <div className="px-3 py-5 text-center font-medium text-muted-foreground sm:px-6">Traditional agency</div>
            <div className="px-3 py-5 text-center font-medium sm:px-6">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm"
                style={{
                  background: "color-mix(in oklab, var(--primary) 10%, white)",
                  color: "var(--primary)",
                  border: "1px solid color-mix(in oklab, var(--primary) 25%, transparent)",
                }}
              >
                Vantarra
              </span>
            </div>
          </div>
          {rows.map(([label, a, b, c], i) => (
            <div
              key={label}
              className={`grid grid-cols-[1.4fr_1fr_1fr_1fr] items-center text-sm ${
                i % 2 === 1 ? "bg-surface/30" : ""
              }`}
            >
              <div className="px-4 py-4 text-foreground/90 sm:px-6">{label}</div>
              <div className="grid place-items-center px-3 py-4 sm:px-6"><Cell v={a} /></div>
              <div className="grid place-items-center px-3 py-4 sm:px-6"><Cell v={b} /></div>
              <div
                className="grid place-items-center px-3 py-4 sm:px-6"
                style={{ background: "color-mix(in oklab, var(--primary) 4%, transparent)" }}
              >
                <Cell v={c} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
