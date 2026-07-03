import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, RefreshCw } from "lucide-react";

type Status = "loading" | "iframe" | "screenshot" | "error";

/**
 * LivePreview
 * -----------
 * Tries to embed the target site in an <iframe>. If the site refuses
 * (X-Frame-Options / frame-ancestors) OR doesn't load within a short window,
 * we swap to a live screenshot service so the user still sees the real site.
 *
 * Screenshot service: image.thum.io — no key required, generated on demand,
 * cached at their edge. We bump a `v` param on refresh to bust cache.
 */
export function LivePreview({
  url,
  name,
  poster,
  videoSrc,
}: {
  url: string;
  name: string;
  poster?: string;
  videoSrc?: string;
}) {
  const [status, setStatus] = useState<Status>("loading");
  const [cacheBust, setCacheBust] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cleanUrl = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const shotUrl = `https://image.thum.io/get/width/1600/noanimate/wait/2/${url}${
    cacheBust ? `?v=${cacheBust}` : ""
  }`;

  useEffect(() => {
    setStatus("loading");
    // If the iframe hasn't reported a successful load in 4s, assume it was
    // blocked by the target's frame headers and fall back to a screenshot.
    timeoutRef.current = setTimeout(() => {
      setStatus((s) => (s === "loading" ? "screenshot" : s));
    }, 4000);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [url, cacheBust]);

  const handleIframeLoad = () => {
    // Some blocked sites still fire `load` with a blank document. We can't
    // read cross-origin contentDocument, so trust the timer for the hard
    // fallback and mark as iframe on load — the screenshot fallback still
    // triggers if the timer already elapsed.
    if (status === "loading") setStatus("iframe");
  };

  const handleIframeError = () => setStatus("screenshot");

  const refresh = () => {
    setCacheBust(Date.now());
  };

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-border bg-white shadow-[0_40px_100px_-40px_rgba(17,24,39,0.35)]"
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 border-b border-black/5 bg-white/80 px-4 py-3 backdrop-blur">
        <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
        <div className="ml-3 flex min-w-0 flex-1 items-center gap-1.5 truncate rounded-md bg-muted/70 px-2.5 py-1 text-[11px] text-muted-foreground">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              status === "loading" ? "bg-amber-400 animate-pulse" : "bg-emerald-500"
            }`}
          />
          <span className="truncate">{cleanUrl}</span>
        </div>
        <button
          type="button"
          onClick={refresh}
          aria-label="Refresh preview"
          className="ml-2 grid h-7 w-7 shrink-0 place-items-center rounded-md text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${status === "loading" ? "animate-spin" : ""}`} />
        </button>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          aria-label="Open live site"
          className="ml-1 inline-flex h-7 items-center gap-1 rounded-md bg-foreground px-2 text-[11px] font-medium text-background transition hover:opacity-90"
        >
          Open <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>

      {/* Viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        {videoSrc ? (
          <video
            src={videoSrc}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ) : (
          <>
        {/* Poster / skeleton behind everything */}
        {poster && (
          <img
            src={poster}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover object-top opacity-60 blur-sm"
          />
        )}

        {/* Iframe attempt */}
        {status !== "screenshot" && status !== "error" && (
          <iframe
            ref={iframeRef}
            key={cacheBust}
            src={url}
            title={`${name} — live site`}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={handleIframeLoad}
            onError={handleIframeError}
            className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-500 ${
              status === "iframe" ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Live screenshot fallback */}
        {status === "screenshot" && (
          <img
            src={shotUrl}
            alt={`${name} live site preview`}
            loading="lazy"
            onError={() => setStatus("error")}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        )}

        {/* Loading shimmer */}
        {status === "loading" && (
          <div className="absolute inset-0 grid place-items-center">
            <div className="flex flex-col items-center gap-3 text-xs text-muted-foreground">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-foreground" />
              Loading live preview…
            </div>
          </div>
        )}

        {/* Hard error fallback (screenshot service also failed) */}
        {status === "error" && (
          <div className="absolute inset-0 grid place-items-center p-6 text-center">
            <div className="max-w-xs space-y-3">
              <div className="text-sm font-medium">Preview unavailable</div>
              <p className="text-xs text-muted-foreground">
                This site blocks embedding. Open it directly to view.
              </p>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary inline-flex"
              >
                Visit {cleanUrl} <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
          </>
        )}
      </div>
    </div>
  );
}
