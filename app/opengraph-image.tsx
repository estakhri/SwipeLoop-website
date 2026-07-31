import { ImageResponse } from "next/og";

export const alt = "SwipeLoop — Small swipes, sharper instincts";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#11151a", color: "#fffdf7", fontFamily: "sans-serif" }}><div style={{ display: "flex", alignItems: "center", gap: 18, color: "#e8ff65", fontSize: 30, fontWeight: 800 }}><div style={{ width: 54, height: 54, borderRadius: 17, display: "flex", alignItems: "center", justifyContent: "center", background: "#e8ff65", color: "#11151a" }}>S</div>SwipeLoop</div><div style={{ display: "flex", flexDirection: "column" }}><div style={{ color: "#e8ff65", textTransform: "uppercase", letterSpacing: 5, fontSize: 20 }}>Scam awareness that sticks</div><div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 750, letterSpacing: -4, lineHeight: 1.05, marginTop: 22 }}>Small swipes.<span>Sharper instincts.</span></div></div></div>, size);
}
