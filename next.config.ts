import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 16: defining localPatterns replaces the default allow-all; list every public path
    // used by `next/image` (plus optional ?v= on dividers).
    localPatterns: [
      { pathname: "/hero.png" },
      { pathname: "/logo.png" },
      { pathname: "/menu-highres.png" },
      { pathname: "/backgrounds/**" },
      { pathname: "/dividers/**" },
      { pathname: "/paintings/**" },
      { pathname: "/food-assets/**" },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
