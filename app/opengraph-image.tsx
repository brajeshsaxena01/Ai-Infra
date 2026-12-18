import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const dynamic = "force-static";
export const alt = `${profile.name}, ${profile.role}`;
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
          background: "#16181d",
          color: "#f4f1ea",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#6ef2c5", letterSpacing: 4 }}>LLM SERVING · GPUS · MLOPS</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ fontSize: 40, color: "#b0b4bd", marginTop: 14 }}>{profile.role}</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#ffb547" }}>vLLM · Gemma · Qwen · Whisper · NVIDIA L4 to H200</div>
      </div>
    ),
    size,
  );
}
