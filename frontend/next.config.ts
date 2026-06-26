import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true, // Enable gzip/brotli
  experimental: {
    optimizeCss: true, // Optimize CSS
  },
  images: {
    unoptimized: true, // Useful if exporting static or utilizing edge cache efficiently
  }
};

export default nextConfig;
