import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CidescoPage } from "@/components/pages/CidescoPage";

export const metadata: Metadata = pageMeta(
  "About CIDESCO · ABTC India",
  "CIDESCO International, founded in Zurich in 1946: diplomas, certificates, and the Indian Section administered by ABTC India.",
  "/cidesco",
);

export default function Page() {
  return <CidescoPage />;
}
