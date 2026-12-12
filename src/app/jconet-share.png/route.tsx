import { readFile } from "node:fs/promises";
import { ImageResponse } from "next/og";
import { socialImage } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const logo = await readFile("public/jconet-lockup-horizontal-white-blue.svg", "base64");

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: "linear-gradient(145deg, #06090f 40%, #0e2450)",
        color: "#f5f8ff",
        fontSize: 48,
        letterSpacing: -1,
      }}
    >
      {/* ImageResponse renders the embedded SVG directly. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`data:image/svg+xml;base64,${logo}`} width={804} height={104} alt="JCoNet LTD" />
      <div style={{ marginTop: 48 }}>Tools for gamers and communities.</div>
    </div>,
    { width: socialImage.width, height: socialImage.height },
  );
}
