import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["next-mdx-remote"],
  experimental: { globalNotFound: true },
  // These fonts are read at runtime by the localized social image functions.
  // Explicit tracing keeps them in Vercel's serverless bundles.
  outputFileTracingIncludes: {
    "/*/opengraph-image": [
      "./public/fonts/manrope-600-normal.ttf",
      "./public/fonts/newsreader-400-italic.ttf",
    ],
  },
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: true },
      { source: "/about", destination: "/en/about", permanent: true },
      { source: "/projects", destination: "/en/projects", permanent: true },
      {
        source: "/projects/:slug",
        destination: "/en/projects/:slug",
        permanent: true,
      },
      { source: "/contact", destination: "/en/contact", permanent: true },
    ];
  },
};
export default nextConfig;
