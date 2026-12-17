import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { GalleryPage } from "@/components/pages/GalleryPage";

export const metadata: Metadata = pageMeta(
  "ABTC Events · ABTC India",
  "Photos from ABTC India national seminars, beauty therapy examinations and conclaves held across the country.",
  "/gallery",
);

export default function Page() {
  return <GalleryPage />;
}
