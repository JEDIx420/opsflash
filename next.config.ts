import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep this prototype address on the maintained service.
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "opsflash\\.netlify\\.app" }],
      destination: "https://opsflash.cloud/",
      permanent: false,
    }];
  },
  reactCompiler: true,
};

export default nextConfig;
