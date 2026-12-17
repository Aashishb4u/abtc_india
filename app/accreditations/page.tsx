import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { AccreditationsPage } from "@/components/pages/AccreditationsPage";

export const metadata: Metadata = pageMeta(
  "Accreditations · ABTC India",
  "CIDESCO school and centre accreditation in India, plus the list of ABTC affiliated beauty therapy and cosmetology schools.",
  "/accreditations",
);

export default function Page() {
  return <AccreditationsPage />;
}
