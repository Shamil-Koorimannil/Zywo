import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "team\\.zywo\\.in" }],
        destination: "https://zywo.in/#team",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
