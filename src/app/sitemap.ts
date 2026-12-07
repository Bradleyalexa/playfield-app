import type { MetadataRoute } from "next";
import { seoConfig, toAbsoluteUrl } from "../config/seo.config";

export default function sitemap(): MetadataRoute.Sitemap {
  return seoConfig.publicRoutes.map((route) => ({
    url: toAbsoluteUrl(route.path),
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.images?.length
      ? { images: route.images.map((img) => toAbsoluteUrl(img)) }
      : {}),
  }));
}
