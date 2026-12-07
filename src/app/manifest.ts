import type { MetadataRoute } from "next";
import { seoConfig } from "../config/seo.config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${seoConfig.siteName} — ${seoConfig.tagline}`,
    short_name: seoConfig.shortName,
    description: seoConfig.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    lang: seoConfig.language,
    background_color: seoConfig.backgroundColor,
    theme_color: seoConfig.themeColor,
    categories: ["sports", "utilities", "productivity"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/Playfield_icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
