import { ImageResponse } from "next/og";

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = "image/png";

const ink = "#141414";

/** Social preview: the page title, in black on white. */
export function renderOgImage({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", backgroundColor: "#ffffff", color: ink }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32 }}>
          <span style={{ fontWeight: 500 }}>Isaac Velez</span>
          <span style={{ color: "#6b6b67" }}>{eyebrow}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: title.length > 60 ? 64 : 84, fontWeight: 500, lineHeight: 1.05, letterSpacing: -3 }}>{title}</span>
          <span style={{ fontSize: 34, marginTop: 24, color: "#6b6b67" }}>{subtitle}</span>
        </div>
      </div>
    ),
    { ...ogImageSize }
  );
}
