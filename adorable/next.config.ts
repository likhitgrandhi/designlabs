import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  output: "standalone",
  transpilePackages: [
    "@toddle-edu/ds-web",
    "@toddle-edu/ds-icons",
    "@toddle-edu/ds-theme",
  ],
};

export default nextConfig;
