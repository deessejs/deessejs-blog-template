import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@workspace/ui", "deesse", "@deessejs/ui"],
}

export default nextConfig
