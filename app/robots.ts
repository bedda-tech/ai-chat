import type { MetadataRoute } from "next";

const BASE_URL = "https://www.bedda.ai";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/pricing",
          "/register",
          "/login",
          "/privacy",
          "/terms",
          "/refund",
          "/acceptable-use",
          "/contact",
        ],
        disallow: [
          "/api/",
          "/settings/",
          "/knowledge-base/",
          "/projects/",
          "/compare/",
          "/studio/",
          "/drive/",
          "/notion/",
          "/admin/",
          "/upgrade/",
          "/subscription/",
          "/chat/",
          "/plugins/",
          "/join/",
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
