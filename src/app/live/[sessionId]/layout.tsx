import type { Metadata } from "next";
import { createNoIndexMetadata } from "../../../config/seo.config";

export const metadata: Metadata = createNoIndexMetadata("Live Match Spectator");

export default function LiveLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
