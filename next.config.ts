import type { NextConfig } from "next";

// GitHub Pages serves this repo at /schema/ (a project page, not a
// <user>.github.io root page), so static asset URLs need that prefix.
// Only applied in the Pages build (see .github/workflows/deploy-pages.yml)
// so local dev/build still runs at the root.
const basePath = process.env.GITHUB_PAGES === "true" ? "/schema" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  images: { unoptimized: true },
};

export default nextConfig;
