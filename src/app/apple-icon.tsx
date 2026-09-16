import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 90,
            fontWeight: 700,
            fontFamily: "monospace",
            color: "#09090b",
          }}
        >
          h<span style={{ color: "#059669" }}>.</span>f
        </div>
      </div>
    ),
    size
  );
}
