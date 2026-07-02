import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

type Data = {
  type: string;
  budget: string;
  timeline: string;
  requirements: string;
  name: string;
  email: string;
  company: string;
};

const projectTypes = ["Marketing website", "Web application", "E-commerce", "Mobile app", "Custom software", "Not sure yet"];
const budgets = ["< $25k", "$25k – $60k", "$60k – $150k", "$150k+"];
const timelines = ["ASAP", "1–3 months", "3–6 months", "Flexible"];

export function Planner() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>({ type: "", budget: "", timeline: "", requirements: "", name: "", email: "", company: "" });
  const [done, setDone] = useState(false);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => setData((d) => ({ ...d, [k]: v }));
  const next = () => setStep((s) => Math.min(s + 1, 4));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const canNext =
    (step === 0 && data.type) ||
    (step === 1 && data.budget) ||
    (step === 2 && data.timeline) ||
    (step === 3 && data.requirements.trim().length > 3) ||
    step === 4;

  return (
    <section id="contact" className="relative overflow-hidden border-t border-border py-28 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(600px 400px at 20% 20%, oklch(0.94 0.03 240 / 0.5), transparent 60%), radial-gradient(500px 400px at 80% 80%, oklch(0.94 0.05 190 / 0.5), transparent 60%)",
        }}
      />
      <div className="container-narrow grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <span className="eyebrow">Let's talk</span>
          <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            Plan your project.
          </h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted-foreground">
            Four small steps. Two minutes of your time. We'll get back with a
            thoughtful reply — never a generic pitch deck.
          </p>
          <div className="mt-10 space-y-3 text-sm">
            <p className="text-muted-foreground">Or write us directly:</p>
            <a href="mailto:hello@vantarra.tech" className="text-lg font-medium text-foreground underline underline-offset-4">
              hello@vantarra.tech
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-[0_30px_80px_-40px_rgba(17,24,39,0.35)] sm:p-10">
            {!done ? (
              <>
                <div className="mb-8 flex items-center gap-2">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="h-1.5 flex-1 rounded-full transition-colors"
                      style={{
                        background: i <= step ? "var(--primary)" : "var(--border)",
                      }}
                    />
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {step === 0 && (
                      <Step title="What are you building?" hint="Pick the closest match — we can refine on the call.">
                        <div className="grid gap-2 sm:grid-cols-2">
                          {projectTypes.map((t) => (
                            <ChoiceBtn key={t} active={data.type === t} onClick={() => { set("type", t); }}>{t}</ChoiceBtn>
                          ))}
                        </div>
                      </Step>
                    )}
                    {step === 1 && (
                      <Step title="What's your budget?" hint="Ballpark — this helps us shape the right proposal.">
                        <div className="grid gap-2 sm:grid-cols-2">
                          {budgets.map((t) => (
                            <ChoiceBtn key={t} active={data.budget === t} onClick={() => set("budget", t)}>{t}</ChoiceBtn>
                          ))}
                        </div>
                      </Step>
                    )}
                    {step === 2 && (
                      <Step title="When do you want to launch?">
                        <div className="grid gap-2 sm:grid-cols-2">
                          {timelines.map((t) => (
                            <ChoiceBtn key={t} active={data.timeline === t} onClick={() => set("timeline", t)}>{t}</ChoiceBtn>
                          ))}
                        </div>
                      </Step>
                    )}
                    {step === 3 && (
                      <Step title="Tell us about the project" hint="A short paragraph is perfect.">
                        <textarea
                          value={data.requirements}
                          onChange={(e) => set("requirements", e.target.value)}
                          rows={6}
                          placeholder="What are you trying to build? Who's it for? Any links we should see?"
                          className="w-full rounded-xl border border-border bg-background p-4 text-[15px] outline-none transition-colors focus:border-foreground/40 focus:ring-2 focus:ring-ring"
                        />
                      </Step>
                    )}
                    {step === 4 && (
                      <Step title="Where can we reach you?">
                        <div className="grid gap-3">
                          <input
                            value={data.name}
                            onChange={(e) => set("name", e.target.value)}
                            placeholder="Your name"
                            className="w-full rounded-xl border border-border bg-background p-3.5 text-[15px] outline-none focus:border-foreground/40 focus:ring-2 focus:ring-ring"
                          />
                          <input
                            type="email"
                            value={data.email}
                            onChange={(e) => set("email", e.target.value)}
                            placeholder="Work email"
                            className="w-full rounded-xl border border-border bg-background p-3.5 text-[15px] outline-none focus:border-foreground/40 focus:ring-2 focus:ring-ring"
                          />
                          <input
                            value={data.company}
                            onChange={(e) => set("company", e.target.value)}
                            placeholder="Company (optional)"
                            className="w-full rounded-xl border border-border bg-background p-3.5 text-[15px] outline-none focus:border-foreground/40 focus:ring-2 focus:ring-ring"
                          />
                        </div>
                      </Step>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex items-center justify-between">
                  <button
                    onClick={back}
                    disabled={step === 0}
                    className="text-sm text-muted-foreground disabled:opacity-40"
                  >
                    ← Back
                  </button>
                  {step < 4 ? (
                    <button
                      onClick={next}
                      disabled={!canNext}
                      className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Continue <span aria-hidden>→</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => setDone(true)}
                      disabled={!data.name || !data.email}
                      className="btn-primary disabled:opacity-50"
                    >
                      Send inquiry
                    </button>
                  )}
                </div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="py-10 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 200, damping: 15 }}
                  className="mx-auto grid h-16 w-16 place-items-center rounded-full"
                  style={{ background: "color-mix(in oklab, var(--success) 15%, white)" }}
                >
                  <Check className="h-8 w-8 text-success" strokeWidth={2.5} />
                </motion.div>
                <h3 className="mt-6 text-2xl font-semibold">Message received.</h3>
                <p className="mt-3 text-muted-foreground">
                  Thanks{ data.name ? `, ${data.name.split(" ")[0]}` : ""}. We'll be in touch within one business day.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xl font-semibold sm:text-2xl">{title}</h3>
      {hint && <p className="mt-2 text-sm text-muted-foreground">{hint}</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

function ChoiceBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-xl border p-4 text-left text-[15px] transition-all ${
        active
          ? "border-foreground bg-foreground text-background"
          : "border-border bg-background hover:border-foreground/40"
      }`}
    >
      {children}
    </button>
  );
}
