import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "next-level-2026.s3.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
