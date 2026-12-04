import type { NextConfig } from 'next';

// In development, /api/v1/* is proxied to the NestJS API so the browser sees one
// origin — the same as production behind Nginx (Section 20).
const nextConfig: NextConfig = {
  async rewrites() {
    if (process.env.NODE_ENV === 'production') return [];
    return [{ source: '/api/v1/:path*', destination: 'http://localhost:4000/api/v1/:path*' }];
  },
};

export default nextConfig;
