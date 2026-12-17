import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { FaqPage } from "@/components/pages/FaqPage";

export const metadata: Metadata = pageMeta(
  "FAQ · ABTC India",
  "Answers to common questions about ABTC examinations, CIDESCO diplomas, eligibility and school accreditation in India.",
  "/faq",
);

export default function Page() {
  return <FaqPage />;
}
