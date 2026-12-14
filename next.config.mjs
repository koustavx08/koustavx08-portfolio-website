/** @type {import('next').NextConfig} */
const nextConfig = {
  // profile picture comes straight from GitHub
  images: { remotePatterns: [{ protocol: "https", hostname: "avatars.githubusercontent.com" }] },
}

export default nextConfig
