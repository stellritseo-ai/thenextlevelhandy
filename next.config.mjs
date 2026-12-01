/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/handyman-near-me-bradley-il',
        destination: '/2026/03/30/handyman-near-me-bradley-il/',
        permanent: true,
      },
      {
        source: '/handyman-near-me-bradley-il/',
        destination: '/2026/03/30/handyman-near-me-bradley-il/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
