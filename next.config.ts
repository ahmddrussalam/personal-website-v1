import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static, so the site does not use Cache Components.
  // That keeps `dynamicParams = false` available, which makes unknown URLs return a real 404.
  pageExtensions: ["ts", "tsx", "mdx"],
  poweredByHeader: false,
  // Basic security headers for every response.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Devlog posts are .mdx files in src/content/devlog.
const withMDX = createMDX({});

export default withMDX(nextConfig);
