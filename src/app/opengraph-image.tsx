import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "ANATOMIE Rouge № 666. Beauty has a darker side.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const img = await readFile(path.join(process.cwd(), "public/video/helix-poster.jpg"));
  const src = `data:image/jpeg;base64,${img.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#050505", position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, objectFit: "cover", opacity: 0.75 }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, rgba(5,5,5,0.95) 0%, rgba(5,5,5,0.4) 60%, rgba(5,5,5,0.1) 100%)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 72, color: "#e9e3e1" }}>
          <div style={{ fontSize: 30, letterSpacing: 14 }}>ANATOMIE</div>
          <div style={{ fontSize: 22, color: "#b8b4b5", marginTop: 8 }}>Rouge № 666</div>
          <div style={{ fontSize: 76, lineHeight: 1, marginTop: 40, maxWidth: 700 }}>BEAUTY HAS A DARKER SIDE.</div>
        </div>
      </div>
    ),
    size,
  );
}
