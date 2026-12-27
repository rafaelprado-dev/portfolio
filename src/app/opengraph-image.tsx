import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { ogImage, siteName } from "@/lib/seo";

export const alt = ogImage.alt;
export const size = { width: ogImage.width, height: ogImage.height };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [font, desktop, phone] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/w95fa/w95f.woff")),
    readFile(join(process.cwd(), "showcase/rafaelos.jpg"), "base64"),
    readFile(join(process.cwd(), "showcase/rafadroid.jpg"), "base64"),
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        background: "linear-gradient(135deg, #000075, #0647ac)",
        color: "#fff",
        fontFamily: "W95FA",
        paddingLeft: 56,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <span style={{ fontSize: 32, color: "#61f2c2" }}>C:\PORTFOLIO&gt;</span>
        <span
          style={{
            fontSize: 104,
            lineHeight: 1,
            textShadow: "6px 6px #000044",
          }}
        >
          {siteName}
        </span>
        <span style={{ fontSize: 38 }}>por Rafael Prado</span>
        <span
          style={{
            marginTop: 36,
            alignSelf: "flex-start",
            padding: "9px 20px",
            background: "#f3efdc",
            color: "#111",
            border: "3px solid white",
            boxShadow: "5px 5px #090922",
            fontSize: 31,
          }}
        >
          rafaelprado.dev
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 480,
          top: 102,
          width: 640,
          height: 360,
          backgroundImage: `url(data:image/jpeg;base64,${desktop})`,
          backgroundSize: "cover",
          boxShadow: "0 0 0 7px #f3efdc, 10px 12px 0 6px #000044",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 48,
          bottom: 58,
          width: 156,
          height: 325,
          backgroundImage: `url(data:image/jpeg;base64,${phone})`,
          backgroundSize: "cover",
          borderRadius: 8,
          boxShadow: "0 0 0 7px #101018, 0 0 0 9px #cdced2",
        }}
      />
    </div>,
    { ...size, fonts: [{ name: "W95FA", data: font }] },
  );
}
