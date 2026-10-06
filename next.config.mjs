/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Lint runs locally / in CI; skip during production build so the
    // deploy doesn't depend on ESLint's native resolver (unrs-resolver).
    ignoreDuringBuilds: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        // Public brand assets (logo, payment badges, platform imagery) are
        // stable, so cache them hard at the edge + in the browser. Rename the
        // file to bust the cache if its content ever changes.
        source: "/static/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/reviews",
        destination: "/cevsterflax-review-scam-legit",
        permanent: true,
      },
      {
        source: "/login",
        destination: "/register",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
