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
    return [{ source: "/contact", destination: "/work-with-us", permanent: true }];
  },
};

export default nextConfig;
