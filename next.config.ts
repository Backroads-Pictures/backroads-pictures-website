import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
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
