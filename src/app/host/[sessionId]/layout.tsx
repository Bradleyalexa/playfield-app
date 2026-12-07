import type { Metadata } from "next";
import { createNoIndexMetadata } from "../../../config/seo.config";

export const metadata: Metadata = createNoIndexMetadata("Host Session Dashboard");

export default function HostSessionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
