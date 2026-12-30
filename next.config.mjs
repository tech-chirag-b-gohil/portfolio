/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      { source: "/experience", destination: "/#experience", permanent: false },
      { source: "/designs/:path*", destination: "/", permanent: false },
    ];
  },
  // Keep production builds from overwriting the running development server's manifests.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
};

export default nextConfig;
