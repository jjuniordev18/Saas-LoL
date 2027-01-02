import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Topo do Rift — Builds de Top Lane";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "radial-gradient(circle at 50% 35%, #12305e 0%, #0a1428 60%, #050b18 100%)", color: "#f0e6d2", fontFamily: "serif" }}>
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#c8aa6e", textTransform: "uppercase" }}>Guia de Top Lane · League of Legends</div>
        <div style={{ fontSize: 110, fontWeight: 900, color: "#e8c87a", marginTop: 24, textTransform: "uppercase" }}>Topo do Rift</div>
        <div style={{ fontSize: 34, color: "#bcb5a4", marginTop: 20 }}>Builds, runas, matchups e tier list do topo</div>
        <div style={{ fontSize: 26, color: "#c8aa6e", marginTop: 36, border: "2px solid #96712d", borderRadius: 999, padding: "10px 28px" }}>rift.juniorgomesdev.com.br</div>
      </div>
    ),
    size
  );
}
