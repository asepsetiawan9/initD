import type { NextConfig } from "next";

const mediaHost = process.env.INITD_MEDIA_HOST?.trim();
const isLocalMediaHost =
  !mediaHost || mediaHost === "127.0.0.1" || mediaHost === "localhost";

const remotePatterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [
  {
    protocol: "http",
    hostname: "127.0.0.1",
    port: "8000",
    pathname: "/storage/**",
  },
  {
    protocol: "http",
    hostname: "localhost",
    port: "8000",
    pathname: "/storage/**",
  },
];

if (mediaHost && mediaHost !== "127.0.0.1" && mediaHost !== "localhost") {
  remotePatterns.push({
    protocol: "https",
    hostname: mediaHost,
    pathname: "/storage/**",
  });
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    dangerouslyAllowLocalIP: isLocalMediaHost,
    remotePatterns,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
