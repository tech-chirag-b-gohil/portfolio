/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // Keep production builds from overwriting the running development server's manifests.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
};

export default nextConfig;
