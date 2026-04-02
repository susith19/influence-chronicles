/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["picsum.photos"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "truthmatternow.com",
        pathname: "/uploads/**"
      }
    ]
  }
};

export default nextConfig;