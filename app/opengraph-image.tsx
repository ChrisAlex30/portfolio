import { ImageResponse } from "next/og";

export const alt = "Christopher Alexander — Senior Full-Stack Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#09090b",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 72,
            height: 72,
            marginBottom: 32,
            borderRadius: 12,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(251, 191, 36, 0.1)",
            border: "2px solid rgba(251, 191, 36, 0.2)",
            color: "#fbbf24",
            fontSize: 28,
            fontWeight: 600,
          }}
        >
          CA
        </div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 600 }}>
          Christopher Alexander
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 28,
            color: "#a1a1aa",
          }}
        >
          Senior Full-Stack Engineer
        </div>
        <div style={{ display: "flex", marginTop: 12, fontSize: 26, color: "#fbbf24" }}>
          Healthcare Platforms · Backend Architecture · Cloud Systems
        </div>
      </div>
    ),
    { ...size }
  );
}
