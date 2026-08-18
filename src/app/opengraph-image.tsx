import { ImageResponse } from "next/og";

export const alt = "Amesha Rajapaksha | Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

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
          padding: 80,
          background: "#0f172a",
          color: "white",
        }}
      >
        <div style={{ fontSize: 28, color: "#60a5fa", fontWeight: 700 }}>
          AR.
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 72,
            fontWeight: 750,
            letterSpacing: "-0.05em",
            lineHeight: 1.05,
          }}
        >
          Amesha Rajapaksha
        </div>
        <div style={{ marginTop: 18, fontSize: 28, color: "#94a3b8" }}>
          IT undergraduate and Web Developer
        </div>
      </div>
    ),
    size,
  );
}
