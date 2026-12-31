import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BANNER } from "./lib/banner";
import { profile } from "./lib/content";
import { drawSword } from "./lib/scenes";

export const alt = `${profile.displayName}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BG = "#000000";
const FG = "#e6e6e6";
const DIM = "#8a8a8a";

export default async function Image() {
  const mono = await readFile(
    join(process.cwd(), "assets/fonts/JetBrainsMono-Regular.ttf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: BG,
          color: FG,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 72px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ fontSize: 25, lineHeight: 1.16, whiteSpace: "pre" }}>
            {BANNER}
          </div>
          <div style={{ fontSize: 21, color: DIM }}>{profile.role}</div>
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 20,
            lineHeight: 1.1,
            whiteSpace: "pre",
          }}
        >
          {drawSword(88)}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "JetBrains Mono", data: mono, style: "normal", weight: 400 },
      ],
    }
  );
}
