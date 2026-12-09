/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  output: "export",
  images: { unoptimized: true },
  devIndicators: false,
};
export default nextConfig;
