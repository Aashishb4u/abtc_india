import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ContactPage } from "@/components/pages/ContactPage";

export const metadata: Metadata = pageMeta(
  "Contact · ABTC India",
  "Contact the ABTC India secretariat in Mahim, Mumbai, by phone or email, or reach the committee members for 2026–2029.",
  "/contact",
);

export default function Page() {
  return <ContactPage />;
}
