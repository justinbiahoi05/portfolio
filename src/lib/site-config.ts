function resolveSiteUrl() {
  const candidate =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL;
  if (!candidate) return "http://localhost:4321";
  try {
    const url = new URL(
      /^https?:\/\//.test(candidate) ? candidate : `https://${candidate}`,
    );
    return /^https?:$/.test(url.protocol)
      ? url.origin
      : "http://localhost:4321";
  } catch {
    return "http://localhost:4321";
  }
}
export const siteConfig = {
  name: "Dang Hoang Huy",
  shortName: "DHH",
  url: resolveSiteUrl(),
  email: "danghoangdanghoang2018@gmail.com",
  github: "https://github.com/justinbiahoi05",
  repository: "https://github.com/justinbiahoi05/portfolio",
  resume: "/resume.pdf",
  themeColor: "#f6f6f2",
} as const;
export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
