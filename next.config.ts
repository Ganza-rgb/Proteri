import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    // French is the default language
    return [{ source: "/", destination: "/fr", permanent: false }];
  },
};

export default nextConfig;
