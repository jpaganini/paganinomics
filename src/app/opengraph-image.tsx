import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";
export const alt = "Julian Paganini · Biology, data & code";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function SocialImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "#edf3fb",
        color: "#172d47",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 24,
          letterSpacing: 5,
          color: "#245ca8",
          marginBottom: 48,
        }}
      >
        RESEARCH · CODE · COLLABORATION
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 76,
          letterSpacing: -3,
          lineHeight: 1.15,
        }}
      >
        Biology, explored
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 76,
          letterSpacing: -3,
          lineHeight: 1.15,
          color: "#245ca8",
        }}
      >
        through data &amp; code.
      </div>
      <div style={{ display: "flex", fontSize: 28, marginTop: 70 }}>
        {profile.name}
      </div>
    </div>,
    size,
  );
}
