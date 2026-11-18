import type { NextConfig } from "next";

const apiOrigin = process.env.INTERNAL_API_ORIGIN || "http://localhost:8000";

// Extra hosts allowed to load dev resources (/_next/*) in `next dev`, e.g. LAN IPs.
// Comma-separated, e.g. ALLOWED_DEV_ORIGINS=192.168.0.102,my-laptop.local
const allowedDevOrigins = (process.env.ALLOWED_DEV_ORIGINS || "192.168.0.102")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const nextConfig: NextConfig = {
  // Pin the workspace root so Turbopack ignores unrelated lockfiles higher up (e.g. ~/package-lock.json).
  turbopack: {
    root: __dirname,
  },
  allowedDevOrigins,
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiOrigin}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
