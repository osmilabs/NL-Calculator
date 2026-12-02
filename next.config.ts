import type { NextConfig } from "next";

const CANONICAL_HOST = "novatedscout.com.au";
/** Other hostnames that reach the app; sent to the canonical domain so search engines index one copy. */
const ALIAS_HOSTS = ["www.novatedscout.com.au", "novatedscout.fly.dev"];

const nextConfig: NextConfig = {
  typedRoutes: true,
  // Self-contained server bundle for the Docker image (see Dockerfile).
  output: "standalone",
  async redirects() {
    return ALIAS_HOSTS.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: `https://${CANONICAL_HOST}/:path*`,
      permanent: true,
    }));
  },
};

export default nextConfig;
