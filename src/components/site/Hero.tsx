import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import studioPoster from "@/assets/studio.jpg";

// Cinematic ambient loop (Mixkit, free license). Mixkit allows hotlinking;
// Pexels responds 403 to hotlinked video requests so we can't use it here.
// Small mobile variant (~360p) + HD desktop variant (~720p) — we pick the
// right one in JS since <source media> is unreliable inside <video>.
const VIDEO_SRC_MOBILE = "https://assets.mixkit.co/videos/4990/4990-360.mp4";
const VIDEO_SRC_DESKTOP = "https://assets.mixkit.co/videos/4990/4990-720.mp4";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);

  useEffect(() => {
    // Respect reduced-motion + explicit data-saver / 2G-3G. Otherwise stream
    // the video on every device (mobile uses the sub-1MB SD variant below).
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slow = conn?.saveData || (conn?.effectiveType && /(^|-)2g/.test(conn.effectiveType));
    if (reduce || slow) return;

    const pickSrc = () =>
      window.matchMedia("(max-width: 640px)").matches ? VIDEO_SRC_MOBILE : VIDEO_SRC_DESKTOP;

    // Defer to after first paint so LCP text isn't blocked by the video fetch.
    const attach = () => setVideoSrc(pickSrc());
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    const id = w.requestIdleCallback
      ? w.requestIdleCallback(attach)
      : window.setTimeout(attach, 250);
    return () => {
      const winIdle = window as unknown as { cancelIdleCallback?: (id: number) => void };
      if (winIdle.cancelIdleCallback) winIdle.cancelIdleCallback(id as number);
      else window.clearTimeout(id as number);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative isolate w-full overflow-hidden"
      aria-label="Vantarra Technologies — building websites that grow businesses"
    >
      {/* Poster + optional video, full-bleed */}
      <div className="absolute inset-0 -z-20 bg-slate-950">
        <img
          src={studioPoster}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {showVideo && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            poster={studioPoster}
            aria-hidden="true"
          >
            {/* Browser picks the first matching <source> — mobile gets the
                lightweight SD file, larger screens upgrade to HD. */}
            <source src={VIDEO_SRC_MOBILE} type="video/mp4" media="(max-width: 640px)" />
            <source src={VIDEO_SRC_DESKTOP} type="video/mp4" />
          </video>
        )}
      </div>

      {/* Readability overlays — layered for depth + contrast at every size */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,10,18,0.78) 0%, rgba(6,10,18,0.55) 40%, rgba(6,10,18,0.55) 65%, rgba(6,10,18,0.92) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(100deg, rgba(6,10,18,0.75) 0%, rgba(6,10,18,0.35) 45%, rgba(6,10,18,0) 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(75% 60% at 15% 30%, rgba(37,99,235,0.28) 0%, transparent 60%), radial-gradient(60% 55% at 88% 82%, rgba(20,184,166,0.26) 0%, transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* Content */}
      <div
        className="relative flex flex-col justify-center px-5 pt-32 pb-24 text-white sm:px-8 sm:pt-40 lg:px-12"
        style={{ minHeight: "100svh" }}
      >
        <div className="mx-auto w-full max-w-6xl">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="max-w-5xl text-balance font-semibold tracking-[-0.035em] text-white [text-shadow:0_2px_30px_rgba(0,0,0,0.35)]"
            style={{
              fontSize: "clamp(2.4rem, 7vw, 6rem)",
              lineHeight: 1.02,
            }}
          >
            We craft digital products{" "}
            <span className="italic font-light text-white/85">that</span>{" "}
            <span className="relative inline-block">
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-1 h-3 rounded-md sm:h-4"
                style={{ background: "color-mix(in oklab, #14B8A6 55%, transparent)" }}
              />
              <span className="relative">grow businesses.</span>
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-slate-900 shadow-[0_20px_60px_-20px_rgba(255,255,255,0.4)] transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              Start your project <span aria-hidden>→</span>
            </Link>
            <Link
              to="/work"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/10 sm:w-auto"
            >
              Explore our work
            </Link>
          </motion.div>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-white/60 sm:flex"
      >
        <span className="h-px w-8 bg-white/40" />
        Scroll
        <span className="h-px w-8 bg-white/40" />
      </div>
    </section>
  );
}
