import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/espaco-espma-downloads",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
