/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
};
export default nextConfig;
