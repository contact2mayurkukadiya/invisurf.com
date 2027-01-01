import type { NextConfig } from 'next';

const backendBase = (
  process.env.BACKEND_BASE_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  'http://localhost:4000'
).replace(/\/+$/, '');

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${backendBase}/api/:path*`,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/screenshots',
        destination: '/features',
        permanent: true,
      },
      {
        source: '/releases',
        destination: '/release-notes',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
