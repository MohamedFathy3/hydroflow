import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  allowedDevOrigins: ["8328-izdagxbw8fro4oolo9q70-7533df1a.sg2.manus.computer", "127.0.0.1"],
};

export default nextConfig;
