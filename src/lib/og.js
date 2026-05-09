import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function renderOg({ eyebrow = "Growth Link Tech Solutions", title }) {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          background: "linear-gradient(180deg, #141c2b 0%, #1e2a3d 60%, #141c2b 100%)",
          display: "flex",
          flexDirection: "column",
          padding: "80px",
          color: "white",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#9babc4",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            marginTop: "auto",
            fontSize: 84,
            lineHeight: 1.05,
            letterSpacing: -1,
            fontWeight: 400,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 40,
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 20,
            color: "#c7d1e0",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 4,
              background: "#2b3a52",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: 1,
            }}
          >
            GL
          </div>
          growthlinktech.com
        </div>
      </div>
    ),
    { ...size }
  );
}
