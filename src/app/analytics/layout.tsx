import type { Metadata } from "next";
import { createNoIndexMetadata } from "../../config/seo.config";

export const metadata: Metadata = createNoIndexMetadata("Admin Analytics");

export default function AnalyticsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
