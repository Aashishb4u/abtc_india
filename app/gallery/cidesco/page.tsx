import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CidescoEventsPage } from "@/components/pages/CidescoEventsPage";

export const metadata: Metadata = pageMeta(
  "CIDESCO Events · ABTC India",
  "CIDESCO world congresses and examiner meetings attended by the Indian Section of CIDESCO International.",
  "/gallery/cidesco",
);

export default function Page() {
  return <CidescoEventsPage />;
}
