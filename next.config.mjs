import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: __dirname,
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
