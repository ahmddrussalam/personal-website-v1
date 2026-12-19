import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static, so the site does not use Cache Components.
  // That keeps `dynamicParams = false` available, which makes unknown URLs return a real 404.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
