import { readFile } from "node:fs/promises";
import path from "node:path";
import { getSiteContent } from "@/content/site";
import type { Locale } from "./i18n/locales";

export function ShareImage({ locale }: { locale: Locale }) {
  const copy = getSiteContent(locale);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: "#f6f6f2",
        color: "#202520",
        padding: "55px 65px",
        fontFamily: "Manrope",
        borderTop: "12px solid #a4432c",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 19,
        }}
      >
        <span>DANG HOANG HUY</span>
        <span>{copy.location}</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "center",
        }}
      >
        <div style={{ fontSize: 70, letterSpacing: "-3px", lineHeight: 1.15 }}>
          {copy.headline}
        </div>
        <div
          style={{
            fontFamily: "Newsreader",
            fontSize: 90,
            color: "#a4432c",
            lineHeight: 1.3,
          }}
        >
          {copy.headlineEm}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #c9cdc2",
          paddingTop: 24,
          fontSize: 21,
          justifyContent: "space-between",
        }}
      >
        <span>{copy.identity}</span>
        <span>DHH / {locale.toUpperCase()}</span>
      </div>
    </div>
  );
}
export async function imageFonts() {
  const [sans, serif] = await Promise.all([
    readFile(path.join(process.cwd(), "public/fonts/manrope-600-normal.ttf")),
    readFile(
      path.join(process.cwd(), "public/fonts/newsreader-400-italic.ttf"),
    ),
  ]);
  return [
    {
      name: "Manrope",
      data: sans.buffer.slice(
        sans.byteOffset,
        sans.byteOffset + sans.byteLength,
      ) as ArrayBuffer,
      weight: 600 as const,
      style: "normal" as const,
    },
    {
      name: "Newsreader",
      data: serif.buffer.slice(
        serif.byteOffset,
        serif.byteOffset + serif.byteLength,
      ) as ArrayBuffer,
      weight: 400 as const,
      style: "normal" as const,
    },
  ];
}
export function AppIcon() {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: "#202520",
        color: "#f6f6f2",
        fontSize: 220,
        fontFamily: "sans-serif",
        letterSpacing: "-20px",
      }}
    >
      h<span style={{ color: "#edac8c" }}>.</span>
    </div>
  );
}
