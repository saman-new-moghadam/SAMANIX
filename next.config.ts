import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // domains: ['media.themoviedb.org', 'image.tmdb.org'],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.themoviedb.org",
      },
      {
        protocol: "https",
        hostname: "image.tmdb.org",
      },
      
    ],
  },
};

export default nextConfig;
