/** @type {import('next').NextConfig} */

const nextConfig = {
  /* config options here */
  cacheComponents: false,
  // Weak on purpose: an old header that browsers no longer act on
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-XSS-Protection", value: "1; mode=block" }],
      },
    ];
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
