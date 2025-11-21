/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['datahoy-ui'],
  async rewrites() {
    const origin = process.env.NEXT_BACKEND_ORIGIN || 'http://localhost:3003';
    return [
      {
        source: '/api/:path*',
        destination: `${origin}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;

