import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF where the browser takes it (smallest), WebP otherwise
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.vimeocdn.com",
        pathname: "/video/**",
      },
    ],
  },
  // Contact became Work With Us — keep old links and search results working
  async redirects() {
    return [
      { source: "/contact", destination: "/work-with-us", permanent: true },
      // The second take on Impact became /impact (Dec 2026); earlier review links used /impact/v2
      { source: "/impact/v2", destination: "/impact", permanent: false },
    ];
  },
};

export default nextConfig;
