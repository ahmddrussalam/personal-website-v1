import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { hasLocale, locales } from "@/i18n/config";

/** The picture shown when a link to the site is shared (WhatsApp, LinkedIn, X…). */
export const alt = `${site.name}, full-stack web developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const fonts = join(process.cwd(), "src/assets/fonts");

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const tagline =
    hasLocale(lang) && lang === "id"
      ? "Developer yang terus berkembang. Bikin aplikasi nyata sambil belajar."
      : "Full-stack developer in progress. Shipping real apps while I learn.";
  const [regular, italic] = await Promise.all([
    readFile(join(fonts, "InstrumentSerif-Regular.ttf")),
    readFile(join(fonts, "InstrumentSerif-Italic.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(180deg, #070b12 0%, #070b12 45%, #0d2a45 100%)",
          color: "#e9e6df",
          fontFamily: "Instrument Serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#8a94a3" }}>
          {site.handle}
          <span style={{ color: "#8fc1e8" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, lineHeight: 0.92, letterSpacing: "-0.02em" }}>Ahmad</div>
          <div style={{ fontSize: 150, lineHeight: 0.92, letterSpacing: "-0.02em", fontStyle: "italic", color: "#8fc1e8" }}>
            Darussalam
          </div>
          <div style={{ marginTop: 36, fontSize: 40, color: "#c9cdd4", maxWidth: 980 }}>{tagline}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Serif", data: regular, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: italic, style: "italic", weight: 400 },
      ],
    },
  );
}
