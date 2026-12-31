import { ImageResponse } from "next/og";

export const alt = "Reversun: Real problems. Simple software.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#ffffff",
          borderLeft: "24px solid #fc6235",
          color: "#14284d",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>Reversun</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1.15 }}>
          <span>Real problems.</span>
          <span>Simple software.</span>
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#55617a" }}>
          PRESENZA: attendance in about 1 minute. QuanBit: learn quantum computing.
        </div>
      </div>
    ),
    size
  );
}
