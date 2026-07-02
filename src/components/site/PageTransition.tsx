import { motion } from "framer-motion";
import { Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

/**
 * Cross-fades each route in. We intentionally do NOT use <AnimatePresence>:
 * on hard reload the exiting child can linger and make the previous page
 * appear to "stick" for a beat. Keying a single motion.div on pathname
 * remounts the tree cleanly and animates only the incoming page.
 */
export function PageTransition() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname]);

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <Outlet />
    </motion.div>
  );
}
