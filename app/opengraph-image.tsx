import { ImageResponse } from "next/og";

export const alt = "InfiniteExpo — Pameran Capstone Infinite Learning";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse((
    <div style={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 76, color: "#ffffff", background: "#000000", backgroundImage: "radial-gradient(ellipse at 82% 50%, #6B2ACC 0%, #000000 65%)" }}>
      <div style={{ fontSize: 28, display: "flex", alignItems: "center" }}>Infinite Learning Indonesia</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 130, fontWeight: 700, letterSpacing: -9 }}>InfiniteExpo</div>
        <div style={{ fontSize: 39, color: "#e8e8ed" }}>Pameran Capstone</div>
      </div>
      <div style={{ display: "flex", height: 5, width: 152, background: "#A366FF" }} />
    </div>
  ), size);
}
