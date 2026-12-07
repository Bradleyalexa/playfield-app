import type { Metadata } from "next";
import { createNoIndexMetadata } from "../../../config/seo.config";

export const metadata: Metadata = createNoIndexMetadata("TV Kiosk Display");

export default function KioskLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
