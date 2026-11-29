import type { NextConfig } from "next";

const basePath = process.env.GITHUB_PAGES === "true" ? "/sessionlens" : undefined;

if (basePath) {
  // Static export cannot read basePath at runtime; expose it for manual fetch() calls.
  process.env.NEXT_PUBLIC_BASE_PATH = basePath;
}

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // The Playwright dev server is reached via 127.0.0.1 while Next binds localhost.
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
