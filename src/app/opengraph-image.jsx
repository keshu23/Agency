import { ImageResponse } from "next/og";

export const alt = "Agency0101 — Web, Mobile, Social & Creative Studio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(circle at 20% 20%, rgba(59,130,246,0.28), transparent 45%), radial-gradient(circle at 85% 75%, rgba(139,92,246,0.26), transparent 45%), #07080B",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "24px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#93C5FD",
          }}
        >
          AGENCY0101 · 3 FOUNDERS · 1 VISION
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            We Build Digital Experiences That Grow Businesses.
          </div>
          <div style={{ fontSize: "28px", color: "#A1A1AA" }}>
            Websites · Mobile Apps · Social Media · Support · Video · Design
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#D4D4D8",
          }}
        >
          <span>agency0101.vercel.app</span>
          <span>New Delhi, India · Worldwide</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
