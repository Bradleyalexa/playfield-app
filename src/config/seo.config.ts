import type { Metadata } from "next";

const DEFAULT_SITE_URL = "https://www.playfield.fit";

function resolveSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).trim();
  const normalized = raw.replace(/\/+$/, "");

  try {
    const parsed = new URL(normalized);
    return parsed.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

const siteUrl = resolveSiteUrl();

export interface PublicRouteConfig {
  path: string;
  lastModified: string;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority: number;
  images?: readonly string[];
}

export const seoConfig = {
  siteName: "Playfield",
  shortName: "Playfield",
  siteUrl,
  locale: "id_ID",
  language: "id",
  tagline: "Pocket Assistant Host Mabar & Pengatur Rotasi Lapangan",
  description:
    "Aplikasi web gratis pengatur game untuk host mabar olahraga raket (Badminton, Tennis, Padel, Tenis Meja, Pickleball, Squash) di Indonesia. Smart WhatsApp list parser, rotasi ganda seimbang, tracker shuttlecock & bola, split bill otomatis, dan mode TV GOR display.",
  themeColor: "#0a0a0a",
  backgroundColor: "#faf8f2",

  defaultOgImage: {
    url: "/playfield_banner.png",
    width: 920,
    height: 320,
    alt: "Playfield — Pocket Assistant Host Mabar & Pengatur Rotasi Lapangan",
  },

  iconPath: "/Playfield_icon.png",

  author: {
    name: "Playfield",
    url: siteUrl,
  },

  social: {
    github: "https://github.com/Bradleyalexa/playfield-app",
  },

  primaryKeywords: [
    "Playfield",
    "aplikasi mabar olahraga",
    "pocket assistant host mabar",
    "pengatur jadwal pertandingan komunitas",
    "split bill lapangan mabar",
    "whatsapp list parser mabar",
    "kiosk score display TV GOR",

    // Badminton / Bulutangkis
    "aplikasi mabar badminton",
    "rotasi lapangan badminton otomatis",
    "badminton queue rotation app",
    "jadwal giliran main bulutangkis",
    "scoring board badminton online",

    // Tennis
    "aplikasi mabar tennis",
    "rotasi ganda tenis lapangan",
    "tennis queue matchmaking",
    "atur jadwal main tennis",

    // Padel
    "aplikasi mabar padel",
    "padel queue rotation indonesia",
    "rotasi turnamen padel ganda",
    "padel matchmaking app",

    // Pickleball
    "aplikasi mabar pickleball",
    "pickleball rotation system",
    "rotasi lapangan pickleball indonesia",

    // Tenis Meja / Pingpong
    "aplikasi mabar tenis meja",
    "pengatur giliran pingpong",
    "turnamen tenis meja komunitas",

    // Squash
    "aplikasi mabar squash",
    "rotasi lapangan squash",
  ] as const,

  supportedSports: [
    "Badminton",
    "Tennis",
    "Padel",
    "Table Tennis (Pingpong)",
    "Pickleball",
    "Squash",
  ] as const,

  /**
   * Public indexable routes used as the single source of truth for sitemap.xml.
   * Update `lastModified` when the corresponding page content changes meaningfully.
   */
  publicRoutes: [
    {
      path: "/",
      lastModified: "2026-12-07",
      changeFrequency: "weekly",
      priority: 1.0,
      images: ["/playfield_banner.png"],
    },
    {
      path: "/cara-pakai",
      lastModified: "2026-12-07",
      changeFrequency: "monthly",
      priority: 0.9,
      images: ["/playfield_banner.png"],
    },
    {
      path: "/education",
      lastModified: "2026-12-07",
      changeFrequency: "monthly",
      priority: 0.8,
      images: ["/playfield_banner.png"],
    },
    {
      path: "/faq",
      lastModified: "2026-12-07",
      changeFrequency: "monthly",
      priority: 0.8,
      images: ["/playfield_banner.png"],
    },
  ] as readonly PublicRouteConfig[],

  /**
   * Private, admin, API, and ephemeral session routes excluded from crawling.
   */
  privateRoutePrefixes: [
    "/api/",
    "/host/",
    "/kiosk/",
    "/live/",
    "/analytics",
    "/mailbox",
  ] as const,
} as const;

export function toAbsoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return normalizedPath === "/" ? seoConfig.siteUrl : `${seoConfig.siteUrl}${normalizedPath}`;
}

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
  ogType?: "website" | "article";
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  };
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  ogType = "website",
  image,
}: PageMetadataOptions): Metadata {
  const fullTitle = `${title} | ${seoConfig.siteName}`;
  const ogImage = {
    url: image?.url ?? seoConfig.defaultOgImage.url,
    width: image?.width ?? seoConfig.defaultOgImage.width,
    height: image?.height ?? seoConfig.defaultOgImage.height,
    alt: image?.alt ?? fullTitle,
  };

  return {
    title,
    description,
    ...(keywords ? { keywords: [...keywords] } : {}),
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: seoConfig.siteName,
      locale: seoConfig.locale,
      type: ogType,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

export function createNoIndexMetadata(title: string, description?: string): Metadata {
  return {
    title,
    ...(description ? { description } : {}),
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    },
  };
}
