import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "coffeeshop-kappa-neon.vercel.app" }],
        destination: "https://kopi-renjana.demo.kalsara.id/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
