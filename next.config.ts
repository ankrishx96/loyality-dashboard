import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Important for static export
  images: {
    unoptimized: true, // Required for Netlify static deploy
  },
};

export default nextConfig;
