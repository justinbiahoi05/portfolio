import localFont from "next/font/local";

export const sans = localFont({
  src: [
    {
      path: "../../public/fonts/manrope-400-normal.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/manrope-600-normal.ttf",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});
export const editorial = localFont({
  src: [
    {
      path: "../../public/fonts/newsreader-400-normal.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/newsreader-400-italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-editorial",
  display: "swap",
  fallback: ["Georgia", "serif"],
});
