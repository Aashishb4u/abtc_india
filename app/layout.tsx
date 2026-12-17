import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { IntroProvider } from "@/lib/intro";
import { Preloader } from "@/components/motion/Preloader";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { AmbientOrbs } from "@/components/motion/AmbientOrbs";
import { Cursor } from "@/components/motion/Cursor";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { JSON_LD, SITE_NAME, SITE_URL, pageMeta } from "@/lib/seo";

// One variable Montserrat file serves both roles; headings and body differ by weight and tracking.
const display = Montserrat({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Montserrat({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  ...pageMeta(
    "ABTC India · Section of CIDESCO International (Reg No. FI1552)",
    "Association of Beauty Therapy and Cosmetology (India), the Indian Section of CIDESCO International. Professional beauty therapy education, ABTC certification and CIDESCO diplomas.",
    "/",
  ),
  keywords: ["ABTC India", "CIDESCO India", "beauty therapy", "cosmetology", "CIDESCO diploma", "beauty therapy certification"],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#030032",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <noscript>
          <style>{`#preloader{display:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <IntroProvider>
          <Preloader />
          <SmoothScroll />
          <ScrollProgress />
          <AmbientOrbs />
          <Cursor />
          <Header />
          <main className="pt-6">{children}</main>
          <Footer />
          <BackToTop />
        </IntroProvider>
      </body>
    </html>
  );
}
