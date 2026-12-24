import type { NextConfig } from "next";

const security = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const config: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 2592000 },
  experimental: { optimizePackageImports: ["react-icons/fa6"] },
  headers: async () => [
    { source: "/:path*", headers: security },
    /* A replaced image can take up to a week to refresh for returning visitors. Give it a new file name to update at once. */
    { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }] },
  ],
};
export default config;
