import type { Metadata } from "next";
import { createNoIndexMetadata } from "../../config/seo.config";

export const metadata: Metadata = createNoIndexMetadata("Admin Mailbox");

export default function MailboxLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
