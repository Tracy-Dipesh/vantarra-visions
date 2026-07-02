import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import studioPoster from "@/assets/studio.jpg";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden"
      aria-label="Vantarra Technologies — building websites that grow businesses"
    >
      {/* Video layer */}
      <div className="absolute inset-0 -z-20">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={studioPoster}
          aria-hidden="true"
        >
          <source
            src="https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_25fps.mp4"
            type="video/mp4"
          />
          <source
            src="https://videos.pexels.com/video-files/6774634/6774634-hd_1920_1080_25fps.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Cinematic overlays for readability */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,12,20,0.72) 0%, rgba(8,12,20,0.55) 45%, rgba(8,12,20,0.85) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(80% 60% at 15% 30%, rgba(37,99,235,0.30) 0%, transparent 60%), radial-gradient(60% 50% at 85% 80%, rgba(20,184,166,0.28) 0%, transparent 60%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-[0.08]" />

      {/* Content */}
      <div className="container-narrow relative flex min-h-[92vh] flex-col justify-end pt-40 pb-20 text-white sm:min-h-[94vh] sm:pb-24">
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/80"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
          Available for new projects · Q3 2026
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05 }}
          className="mt-6 max-w-5xl text-balance text-[44px] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[88px]"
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

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-7 max-w-xl text-[17px] leading-relaxed text-white/75 sm:text-lg"
        >
          Vantarra Technologies is a senior studio designing and engineering
          high-performance websites, scalable web apps, and custom software for
          teams that want to stand out — not blend in.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-900 shadow-[0_20px_60px_-20px_rgba(255,255,255,0.4)] transition-transform hover:-translate-y-0.5"
          >
            Start your project <span aria-hidden>→</span>
          </Link>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/10"
          >
            Explore our work
          </Link>
        </motion.div>

        {/* Bottom meta row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="mt-16 flex flex-wrap items-end justify-between gap-8 border-t border-white/15 pt-8"
        >
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {["#2563EB", "#14B8A6", "#10B981", "#0F172A"].map((c, i) => (
                <span
                  key={i}
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-white/90"
                  style={{ background: c }}
                />
              ))}
            </div>
            <p className="text-sm text-white/70">
              Trusted by <span className="font-medium text-white">80+ teams</span> shipping better product.
            </p>
          </div>

          <div className="hidden gap-10 text-white/70 sm:flex">
            <Stat value="120+" label="Projects shipped" />
            <Stat value="6 yrs" label="Building products" />
            <Stat value="98%" label="Client retention" />
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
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

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-xl font-semibold text-white">{value}</div>
      <div className="text-xs uppercase tracking-widest text-white/60">{label}</div>
    </div>
  );
}
