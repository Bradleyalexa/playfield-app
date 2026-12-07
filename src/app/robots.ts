import type { MetadataRoute } from "next";
import { seoConfig, toAbsoluteUrl } from "../config/seo.config";

export default function robots(): MetadataRoute.Robots {
  const disallow = [...seoConfig.privateRoutePrefixes];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow,
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "OAI-SearchBot",
          "ClaudeBot",
          "anthropic-ai",
          "Claude-Web",
          "Google-Extended",
          "PerplexityBot",
          "Applebot-Extended",
        ],
        allow: "/",
        disallow,
      },
    ],
    sitemap: toAbsoluteUrl("/sitemap.xml"),
    host: seoConfig.siteUrl,
  };
}
