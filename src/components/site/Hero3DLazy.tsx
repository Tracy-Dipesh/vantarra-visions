import { lazy, Suspense, useEffect, useState } from "react";

const Hero3D = lazy(() =>
  import("./Hero3D").then((m) => ({ default: m.Hero3D })),
);

function Fallback() {
  return (
    <div
      className="relative h-[440px] w-full overflow-hidden rounded-3xl sm:h-[540px] lg:h-[620px]"
      aria-hidden
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.96 0.03 240) 0%, oklch(0.97 0.02 200) 60%, oklch(0.96 0.04 190) 100%)",
        }}
      />
      {/* Simple laptop silhouette poster */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative h-56 w-80 sm:h-64 sm:w-96">
          <div className="absolute inset-x-0 top-0 h-40 rounded-t-xl bg-white shadow-[0_10px_40px_-15px_rgba(17,24,39,0.25)] sm:h-48">
            <div className="h-5 rounded-t-xl bg-surface" />
            <div className="p-4">
              <div className="h-2 w-16 rounded bg-primary/60" />
              <div className="mt-3 h-4 w-3/4 rounded bg-foreground/80" />
              <div className="mt-2 h-4 w-1/2 rounded bg-foreground/70" />
              <div className="mt-4 flex gap-2">
                <div className="h-16 w-24 rounded-lg bg-teal/20" />
                <div className="h-16 flex-1 rounded-lg bg-primary/15" />
              </div>
            </div>
          </div>
          <div className="absolute inset-x-[-8%] bottom-0 h-3 rounded-b-2xl bg-neutral-200" />
        </div>
      </div>
    </div>
  );
}

export function Hero3DLazy() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Defer 3D past first paint to protect LCP/CLS
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const idle = (cb: () => void) => {
      const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number })
        .requestIdleCallback;
      if (ric) ric(cb, { timeout: 1500 });
      else setTimeout(cb, 600);
    };
    idle(() => setReady(true));
  }, []);

  if (!ready) return <Fallback />;

  return (
    <Suspense fallback={<Fallback />}>
      <Hero3D />
    </Suspense>
  );
}
