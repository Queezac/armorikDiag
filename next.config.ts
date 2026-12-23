import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Une seule adresse pour Google : www redirige vers le domaine principal
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.armorik-diagnostics.fr" }],
        destination: "https://armorik-diagnostics.fr/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    unoptimized: process.env.NODE_ENV === "development",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'directus.armorik-diagnostics',
        port: '',
        pathname: '/assets/**'
      }
    ]
  },
};

export default nextConfig;
