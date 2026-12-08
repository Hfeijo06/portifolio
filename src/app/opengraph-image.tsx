import { ImageResponse } from "next/og";

export const alt = "Henrique Feijó | Desenvolvedor Full-Stack";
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
          justifyContent: "center",
          padding: "80px",
          background: "#09090b",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "#10b981",
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          Full-Stack Developer
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 112,
            fontWeight: 700,
            marginTop: 24,
          }}
        >
          Henrique Feijó
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 36,
            color: "#a1a1aa",
            marginTop: 32,
          }}
        >
          React · Next.js · TypeScript · Node.js · PHP · MySQL
        </div>
      </div>
    ),
    size
  );
}
