import { ImageResponse } from "next/og";

export const contentType = "image/png";

const sizes = [
  { id: "16", size: 16 },
  { id: "32", size: 32 },
];

export function generateImageMetadata() {
  return sizes.map(({ id, size }) => ({
    id,
    size: { width: size, height: size },
    contentType,
  }));
}

export default function Icon({ id }: { id: string }) {
  const { size } = sizes.find((s) => s.id === id) ?? sizes[1];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "transparent",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: size * 0.72,
            fontWeight: 700,
            fontFamily: "monospace",
            color: "#ffffff",
          }}
        >
          h<span style={{ color: "#34d399" }}>.</span>f
        </div>
      </div>
    ),
    { width: size, height: size }
  );
}
