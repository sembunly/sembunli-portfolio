import type { NextConfig } from "next";
import { redirects } from "./vercel.json";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep the final slash in homepage canonical/OG metadata without rewriting paths.
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  // Apply the same host redirects in next start and on non-Vercel hosts.
  redirects() {
    return redirects.map((redirect) => ({
      ...redirect,
      has: redirect.has.map(({ value }) => ({ type: "host" as const, value })),
    }));
  },
};

export default nextConfig;
