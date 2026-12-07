import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono, Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { seoConfig } from "../config/seo.config";
import { generateRootGraphSchema } from "../lib/structured-data";
import { StructuredData } from "../components/common/StructuredData";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["600", "800", "900"],
});

const defaultTitle = `${seoConfig.siteName} — ${seoConfig.tagline}`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: seoConfig.themeColor,
};

export const metadata: Metadata = {
  metadataBase: new URL(seoConfig.siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${seoConfig.siteName}`,
  },
  description: seoConfig.description,
  applicationName: seoConfig.siteName,
  category: "sports",
  authors: [{ name: seoConfig.author.name, url: seoConfig.siteUrl }],
  creator: seoConfig.author.name,
  publisher: seoConfig.author.name,
  keywords: [...seoConfig.primaryKeywords],
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: defaultTitle,
    description: seoConfig.description,
    url: "/",
    siteName: seoConfig.siteName,
    locale: seoConfig.locale,
    type: "website",
    images: [seoConfig.defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: seoConfig.description,
    images: [seoConfig.defaultOgImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: seoConfig.iconPath, type: "image/png" },
    ],
    apple: "/apple-icon.png",
    shortcut: seoConfig.iconPath,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={seoConfig.language}
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#faf8f2] text-[#0a0a0a] font-sans selection:bg-[#ccff00] selection:text-black">
        <StructuredData data={generateRootGraphSchema()} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
