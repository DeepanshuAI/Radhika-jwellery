import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/shop/bridal', destination: '/bridal', permanent: true },
      { source: '/collections/bridal', destination: '/bridal', permanent: true },
    ];
  },
};

export default nextConfig;
