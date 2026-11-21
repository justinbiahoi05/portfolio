import { siteConfig } from "./site-config";

export function gmailComposeUrl() {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: siteConfig.email,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}
