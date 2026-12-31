"use client";

import { useEffect } from "react";

/** Returning visitors of the old app: fetch the new sw.js, which clears its saved pages and removes itself. */
export function PwaRegistration() {
  useEffect(() => {
    navigator.serviceWorker
      ?.getRegistrations()
      .then((all) => {
        for (const r of all) {
          r.update().catch(() => {});
        }
      })
      .catch(() => {});
  }, []);

  return null;
}
