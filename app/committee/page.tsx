import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CommitteePage } from "@/components/pages/CommitteePage";

export const metadata: Metadata = pageMeta(
  "Committee · ABTC India",
  "The managing committee and sub-committee of ABTC India for 2026–2029, the Indian Section of CIDESCO International.",
  "/committee",
);

export default function Page() {
  return <CommitteePage />;
}
