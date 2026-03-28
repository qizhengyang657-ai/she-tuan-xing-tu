/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: "next-oss-build",
  output: "export",
  outputFileTracing: false,
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  }
};

export default nextConfig;
