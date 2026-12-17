import type { Metadata } from "next";

// Production domain; NEXT_PUBLIC_SITE_URL overrides it (e.g. for a staging deploy).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.abtcindia.com").replace(/\/$/, "");
export const SITE_NAME = "ABTC India";
const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "ABTC India, Section of CIDESCO International" };

/** Per-page metadata: title, description, self-canonical, and matching Open Graph / Twitter tags. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    // explicit image: a page's own openGraph replaces the inherited one, dropping app/opengraph-image
    openGraph: { title, description, url: path, siteName: SITE_NAME, locale: "en_IN", type: "website", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}

export const ROUTES = [
  "/",
  "/about",
  "/cidesco",
  "/education",
  "/accreditations",
  "/committee",
  "/gallery",
  "/gallery/cidesco",
  "/faq",
  "/contact",
];

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Radhakunj CHS Ltd, Flat No. 1/A, Ground Floor, D Wing, Manmala Tank Road, Mahim",
  addressLocality: "Mumbai",
  addressRegion: "Maharashtra",
  postalCode: "400016",
  addressCountry: "IN",
};

export const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: "Association of Beauty Therapy and Cosmetology (India)",
      alternateName: ["ABTC India", "ABTC"],
      description:
        "The Indian Section of CIDESCO International, offering professional beauty therapy education, ABTC certification and CIDESCO diplomas.",
      url: SITE_URL,
      logo: `${SITE_URL}/images/brand/abtc-india-logo.png`,
      email: "abtcindia@gmail.com",
      telephone: "+91-9820994882",
      address: ADDRESS,
      areaServed: "IN",
      memberOf: { "@type": "Organization", name: "CIDESCO International", url: "https://www.cidesco.com" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};
