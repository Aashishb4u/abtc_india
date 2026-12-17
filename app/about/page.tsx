import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { AboutPage } from "@/components/pages/AboutPage";

export const metadata: Metadata = pageMeta(
  "About ABTC · Association of Beauty Therapy and Cosmetology (India)",
  "Meet ABTC India, the Indian Section of CIDESCO International: our founders, examiners, aims and accredited beauty therapy schools across India.",
  "/about",
);

export default function Page() {
  return <AboutPage />;
}
