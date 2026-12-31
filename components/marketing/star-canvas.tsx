"use client";

import { useEffect } from "react";

type StarWindow = { beddaStar?: () => (() => void) | undefined };

/** The living star behind the home page. Each [data-stage] section names the shape its particles take (public/star.js). */
export function StarCanvas() {
  useEffect(() => {
    const page = window as unknown as StarWindow;
    let stop: (() => void) | undefined;
    let gone = false;
    const start = () => {
      if (!gone) {
        stop = page.beddaStar?.();
      }
    };
    if (page.beddaStar) {
      start();
    } else {
      const script = document.createElement("script");
      script.src = "/star.js";
      script.onload = start;
      document.head.append(script);
    }
    return () => {
      gone = true;
      stop?.();
    };
  }, []);

  return <canvas className="site-star" id="c" />;
}
