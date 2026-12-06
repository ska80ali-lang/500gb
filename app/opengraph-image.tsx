import { ImageResponse } from "next/og";
import { formatPrice, product } from "@/config/product";

// Social sharing image, generated at build time from product config.
// To use a custom image instead, delete this file and add app/opengraph-image.png (1200×630).
export const alt = `${product.name} — ${product.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(180deg, #FFFFFF 0%, #F5F5F7 100%)",
          color: "#1D1D1F",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", background: "#1D1D1F", color: "#FFFFFF", fontSize: 26, fontWeight: 700, padding: "6px 12px", borderRadius: 10 }}>
            500
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#6E6E73" }}>Creator Editor Bundle</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>{product.name}</div>
          <div style={{ display: "flex", fontSize: 32, color: "#6E6E73", marginTop: 20 }}>
            Transitions · LUTs · Sound effects · VFX overlays · Tools
          </div>
        </div>
        <div style={{ display: "flex", gap: 20, fontSize: 30 }}>
          {[product.stats.size.value, `${product.stats.files.value} files`, `${product.bonus.hours}h course bonus`, formatPrice()].map((t, i) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "12px 22px",
                borderRadius: 999,
                border: i === 3 ? "1px solid #0071E3" : "1px solid rgba(0,0,0,0.12)",
                background: i === 3 ? "#0071E3" : "#FFFFFF",
                color: i === 3 ? "#FFFFFF" : "#1D1D1F",
                fontWeight: 600,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
