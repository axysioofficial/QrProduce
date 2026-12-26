import { ImageResponse } from "next/og";

// Rendered to a 1200x630 PNG at build time. Facebook, WhatsApp, X and LinkedIn
// do not support SVG images in link previews, so this replaces public/og-image.svg.
export const alt = "QrProduce - Free Online QR Code Generator";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          padding: "80px",
          background: "#FFFFFF",
          color: "#0A0A0A",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <div
            style={{
              width: "88px",
              height: "88px",
              borderRadius: "22px",
              background: "#000000",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "52px",
              fontWeight: 800,
            }}
          >
            Q
          </div>
          <div style={{ fontSize: "44px", fontWeight: 700 }}>QrProduce</div>
        </div>
        <div
          style={{
            marginTop: "48px",
            fontSize: "76px",
            fontWeight: 800,
            lineHeight: 1.08,
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          Free QR Code Generator
        </div>
        <div style={{ marginTop: "28px", fontSize: "34px", color: "#525252" }}>
          Turn any URL into a custom QR code. Download PNG, SVG or JPEG.
        </div>
        <div style={{ marginTop: "56px", fontSize: "28px", color: "#404040", fontWeight: 600 }}>
          No sign-up · No ads · Nothing stored
        </div>
      </div>
    ),
    size,
  );
}
