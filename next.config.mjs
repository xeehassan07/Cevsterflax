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
