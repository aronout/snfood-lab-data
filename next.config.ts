import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["streamdown"],

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "s.agent-f.io",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "s.on-out.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn-img.thehandsome.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
