import type { MetadataRoute } from "next";

const BASE_URL = "https://www.bedda.ai";

/** Public pages only. Old article, comparison and model pages are closed: see LEGACY_MARKETING_ENABLED. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/pricing", "/contact", "/help", "/refund", "/acceptable-use"].map(
    (path) => ({ url: `${BASE_URL}${path}` })
  );
}
