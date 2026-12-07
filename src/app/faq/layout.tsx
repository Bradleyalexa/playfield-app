import type { Metadata } from "next";
import { FAQ_ITEMS } from "../../data/app-guide-data";
import { createPageMetadata } from "../../config/seo.config";
import { generateFAQSchema, generateBreadcrumbSchema } from "../../lib/structured-data";
import { StructuredData } from "../../components/common/StructuredData";

export const metadata: Metadata = createPageMetadata({
  title: "FAQ & Tanya Jawab Host Mabar",
  description:
    "Pertanyaan yang sering diajukan mengenai cara pakai Playfield, sistem matchmaking rotasi adil, fitur display TV GOR kiosk, dan pengelolaan iuran mabar.",
  path: "/faq",
  image: {
    url: "/playfield_banner.png",
    alt: "FAQ Playfield",
  },
});

export default function FaqLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <StructuredData
        data={generateBreadcrumbSchema([
          { name: "Beranda", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      <StructuredData data={generateFAQSchema(FAQ_ITEMS, "/faq")} />
      {children}
    </>
  );
}
