import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@deessejs-blog/ui", "deesse", "@deessejs/ui"],
}

export default nextConfig
