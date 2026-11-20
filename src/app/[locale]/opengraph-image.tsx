import { ImageResponse } from "next/og";
import { ShareImage, imageFonts } from "@/lib/metadata-images";
import { requireLocale, type LocaleParams } from "@/lib/portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function OpenGraphImage({ params }: LocaleParams) {
  const locale = requireLocale((await params).locale);
  return new ImageResponse(<ShareImage locale={locale} />, {
    ...size,
    fonts: await imageFonts(),
  });
}
