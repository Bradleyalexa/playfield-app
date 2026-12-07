import type { Metadata } from "next";
import { createPageMetadata } from "../../config/seo.config";
import { generateBreadcrumbSchema } from "../../lib/structured-data";
import { StructuredData } from "../../components/common/StructuredData";

export const metadata: Metadata = createPageMetadata({
  title: "Panduan Aturan & Sistem Scoring Olahraga Raket",
  description:
    "Pelajari regulasi resmi, sistem perhitungan poin, format lapangan, dan etika bermain untuk Badminton, Tenis, Padel, Tenis Meja, Pickleball, dan Squash.",
  path: "/education",
  ogType: "article",
  image: {
    url: "/playfield_banner.png",
    alt: "Panduan Olahraga Playfield",
  },
});

export default function EducationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <StructuredData
        data={generateBreadcrumbSchema([
          { name: "Beranda", path: "/" },
          { name: "Edukasi & Aturan Olahraga", path: "/education" },
        ])}
      />
      {children}
    </>
  );
}
