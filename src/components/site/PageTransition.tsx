import { Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

/**
 * Plain <Outlet /> with scroll-to-top on route change.
 *
 * We removed the framer-motion cross-fade: keying a motion wrapper on
 * pathname caused the previous route's DOM to stay visible for one paint
 * on the very first navigation after a hard reload (the old tree hadn't
 * unmounted before the new one animated in from opacity:0). Snap-swapping
 * routes is the reliable fix; add transitions back later at the route
 * level, not around <Outlet />.
 */
export function PageTransition() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname]);

  return <Outlet />;
}
