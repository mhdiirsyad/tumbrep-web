import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ['192.168.0.100'],
  images: {
    remotePatterns: [
      {hostname: 'res.cloudinary.com',}
    ]
  },
};

export default nextConfig;
