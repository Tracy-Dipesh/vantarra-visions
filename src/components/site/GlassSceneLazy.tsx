import { lazy, Suspense, useEffect, useRef, useState } from "react";

const GlassScene = lazy(() => import("./GlassScene"));

type Props = {
  variant?: "orb" | "torus" | "stack";
  className?: string;
  ariaLabel?: string;
};

/**
 * Lazy, viewport-aware wrapper for the 3D scene. Skips entirely for
 * reduced-motion users and only mounts once visible so it never blocks LCP.
 */
export function GlassSceneLazy({ variant = "orb", className, ariaLabel }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [allowed, setAllowed] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setAllowed(false);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
            break;
          }
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} aria-label={ariaLabel} role="img">
      {allowed && visible && (
        <Suspense fallback={null}>
          <GlassScene variant={variant} />
        </Suspense>
      )}
    </div>
  );
}
