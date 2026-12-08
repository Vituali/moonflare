import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Configure assetPrefix for chess subdomain
  assetPrefix: undefined,
};

export default nextConfig;
