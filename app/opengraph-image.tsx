import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "ABTC India, Section of CIDESCO International";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Shared social card for every route; brand navy with the ABTC logo.
export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/images/brand/abtc-india-logo.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #030032 0%, #0b1a5c 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", background: "white", borderRadius: 24, padding: "20px 28px", alignSelf: "flex-start" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={196} height={107} alt="" />
        </div>
        <div style={{ marginTop: 48, fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>
          Association of Beauty Therapy and Cosmetology (India)
        </div>
        <div style={{ marginTop: 24, fontSize: 32, opacity: 0.8 }}>
          Indian Section of CIDESCO International · Reg No. FI1552
        </div>
      </div>
    ),
    size,
  );
}
