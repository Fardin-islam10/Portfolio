import { ImageResponse } from "next/og";
import { profile, profileDescription } from "@/data/profile";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const bg = "#fbf6f0";
const ink = "#2b2620";
const muted = "rgba(43,38,32,0.72)";
const cream = "#fbf6f0";
const terra = "#ce6635";
const rust = "#9e3e1d";

const serif = "'Georgia', 'Times New Roman', serif";
const sans =
  "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
const mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: bg,
          padding: "64px 72px",
          color: ink,
          fontFamily: sans,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                border: `2px solid ${terra}`,
                color: terra,
                fontFamily: "sans-serif",
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" />
              </svg>
            </div>
            <div style={{ fontSize: "16px", letterSpacing: "3px", color: muted, fontFamily: mono }}>
              CSE / AIUB / 2027
            </div>
          </div>
          <div style={{ fontSize: "15px", letterSpacing: "2px", color: rust, fontFamily: mono }}>
            FRONTEND · REACT · NEXT.JS
          </div>
        </div>

        <div style={{ display: "flex", gap: "48px", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div
              style={{
                display: "flex",
                fontSize: "72px",
                fontWeight: 500,
                letterSpacing: "-2px",
                lineHeight: 1.02,
                fontFamily: serif,
              }}
            >
              S M <span style={{ fontStyle: "italic", color: terra }}>Fardin</span> Islam<span style={{ color: terra }}>.</span>
            </div>
            <div style={{ marginTop: "22px", fontSize: "25px", color: muted, fontFamily: sans }}>
              {profileDescription}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              alignItems: "center",
              justifyContent: "center",
              width: "300px",
              padding: "28px 24px",
              borderRadius: "20px",
              background:
                "linear-gradient(160deg, #d9743f 0%, #ce6635 30%, #9e3e1d 100%)",
              color: cream,
              fontFamily: serif,
              fontStyle: "italic",
              fontSize: "20px",
              lineHeight: 1.5,
            }}
          >
            <div>Frontend Engineer.</div>
            <div>Growing into Backend.</div>
            <div>Future Engineer.</div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(43,38,32,0.16)",
            paddingTop: "28px",
            fontSize: "14px",
            letterSpacing: "2px",
            color: muted,
            fontFamily: mono,
          }}
        >
          <div>BUILD → LEARN → CREATE</div>
          <div style={{ color: terra }}>{profile.siteUrl.replace("https://", "")}</div>
        </div>
      </div>
    ),
    { ...size }
  );
}