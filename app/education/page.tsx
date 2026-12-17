import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { EducationPage } from "@/components/pages/EducationPage";

export const metadata: Metadata = pageMeta(
  "Education · ABTC India",
  "ABTC and CIDESCO beauty therapy certification in India: qualifications, aims of the association, and regional education faculty.",
  "/education",
);

export default function Page() {
  return <EducationPage />;
}
