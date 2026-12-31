import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "bedda.ai",
    short_name: "bedda.ai",
    description: "The home of bedda chat.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "browser",
    orientation: "portrait",
    background_color: "#07131b",
    theme_color: "#07131b",
    categories: ["productivity", "utilities"],
    lang: "en",
    icons: [
      {
        src: "/images/favicons/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/images/favicons/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/images/favicons/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/images/favicons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
