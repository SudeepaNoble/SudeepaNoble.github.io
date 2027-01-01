import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { AlongTheWaySection } from "@/components/along-the-way-section";

export const metadata: Metadata = {
  title: "While We’re Here with Sudeepa",
  description:
    "A collection of Sudeepa Kolli's newsletter ideas, recipes, perspectives, and small things worth sharing.",
  alternates: { canonical: "/along-the-way/" },
};

export default function AlongTheWayPage() {
  return (
    <SiteShell mainClassName="min-h-[calc(100vh-10.5rem)]">
      <AlongTheWaySection />
    </SiteShell>
  );
}
