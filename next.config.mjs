/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  // Not in nav, the sitemap, or llms.txt on purpose — a personal blackjack
  // strategy trainer, reachable only if you already know the URL. The static
  // build lives at public/21/index.html; this just drops the /index.html
  // suffix so it bookmarks cleanly as dianatofan.net/21.
  async rewrites() {
    return [
      {
        source: "/21",
        destination: "/21/index.html",
      },
    ]
  },
  images: {
    // `unoptimized: true` used to be set here, which disabled srcset generation
    // entirely — every `sizes` prop in the app was inert and local images shipped
    // at full resolution regardless of the slot they render into.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    // Default ladder jumps 1200 -> 1920, so a 2x-DPR card (needs ~1368) pulled a
    // 1920 candidate: ~40% more pixels than the slot. The 1440 rung closes that gap.
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920, 2048, 3840],
    loaderFile: "./lib/image-loader.js",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
}

export default nextConfig
