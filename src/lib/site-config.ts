// Canonical metadata must remain on the official domain, including preview
// builds and builds with stale environment values. Local navigation is relative.
export const PRODUCTION_SITE_URL = "https://danghoanghuy-portfolio.vercel.app";
export const siteConfig = {
  name: "Dang Hoang Huy",
  shortName: "DHH",
  url: PRODUCTION_SITE_URL,
  email: "danghoangdanghoang2018@gmail.com",
  github: "https://github.com/justinbiahoi05",
  repository: "https://github.com/justinbiahoi05/portfolio",
  // The configured repository currently returns 404 without authentication.
  repositoryPublic: false,
  resume: "/resume.pdf",
  themeColor: "#f6f6f2",
} as const;
export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
