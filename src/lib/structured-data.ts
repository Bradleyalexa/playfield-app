import { seoConfig, toAbsoluteUrl } from "../config/seo.config";

const ORG_ID = `${seoConfig.siteUrl}/#organization`;
const WEBSITE_ID = `${seoConfig.siteUrl}/#website`;
const WEBAPP_ID = `${seoConfig.siteUrl}/#webapp`;

export function generateRootGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: seoConfig.siteName,
        url: seoConfig.siteUrl,
        logo: {
          "@type": "ImageObject",
          url: toAbsoluteUrl(seoConfig.iconPath),
          width: 512,
          height: 512,
        },
        description: seoConfig.description,
        sameAs: Object.values(seoConfig.social),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: seoConfig.siteName,
        url: seoConfig.siteUrl,
        inLanguage: seoConfig.language,
        description: seoConfig.description,
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "WebApplication",
        "@id": WEBAPP_ID,
        name: seoConfig.siteName,
        url: seoConfig.siteUrl,
        inLanguage: seoConfig.language,
        applicationCategory: "SportsApplication",
        operatingSystem: "All (Web Browser)",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        isAccessibleForFree: true,
        description: seoConfig.description,
        publisher: { "@id": ORG_ID },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "IDR",
        },
        featureList: [
          "Smart WhatsApp list parser",
          "Rotasi pertandingan ganda seimbang (Badminton, Tennis, Padel, Tenis Meja, Pickleball, Squash)",
          "Mode TV GOR Kiosk full-screen display",
          "Live spectator scoreboard & match status via QR code",
          "Kalkulator split bill & tracker shuttlecock/bola",
        ],
        screenshot: toAbsoluteUrl(seoConfig.defaultOgImage.url),
      },
    ],
  };
}

export function generateBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function generateFAQSchema(
  faqs: Array<{ question: string; answer: string }>,
  pagePath: string = "/faq"
) {
  const pageUrl = toAbsoluteUrl(pagePath);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    inLanguage: seoConfig.language,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateHowToSchema(
  steps: Array<{ step: number; title: string; description: string }>,
  pagePath: string = "/cara-pakai"
) {
  const pageUrl = toAbsoluteUrl(pagePath);
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${pageUrl}#howto`,
    inLanguage: seoConfig.language,
    name: "Panduan Cara Mengatur Mabar Olahraga dengan Playfield",
    description:
      "Panduan langkah demi langkah menggunakan Playfield untuk rotasi lapangan, smart WhatsApp list parsing, display TV GOR, dan split bill otomatis.",
    totalTime: "PT5M",
    step: steps.map((s) => ({
      "@type": "HowToStep",
      position: s.step,
      name: s.title,
      text: s.description,
      url: `${pageUrl}#langkah-${s.step}`,
    })),
  };
}
