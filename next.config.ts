import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Avoid picking a parent folder when another lockfile exists higher in the tree.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
