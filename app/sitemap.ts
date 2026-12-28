import type { MetadataRoute } from "next";

const BASE_URL = "https://www.bedda.ai";

/** Public pages only. Blog, comparison, use-case and model pages were removed (they redirect to /home). */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/home",
    "/pricing",
    "/contact",
    "/terms",
    "/privacy",
    "/refund",
    "/acceptable-use",
  ].map((path) => ({ url: `${BASE_URL}${path}` }));
}
