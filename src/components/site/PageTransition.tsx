import { AnimatePresence, motion } from "framer-motion";
import { Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

/**
 * Wraps the app's <Outlet /> with a soft cross-fade + subtle lift between routes.
 * Keyed on pathname so each route mounts as a new motion child.
 */
export function PageTransition() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Scroll to top on route change (AnimatePresence unmount can otherwise land mid-page).
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname]);

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  );
}

