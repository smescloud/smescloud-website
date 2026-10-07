const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  images: {
    formats: ['image/webp'],
    minimumCacheTTL: 86400
  },
  async headers() {
    const cacheHeaders = [
      {
        key: 'Cache-Control',
        value: 'public, max-age=86400, s-maxage=2592000, stale-while-revalidate=604800'
      }
    ];

    return [
      { source: '/illustrations/:path*', headers: cacheHeaders },
      { source: '/tiles/:path*', headers: cacheHeaders },
      { source: '/brand/:path*', headers: cacheHeaders }
    ];
  },
  async redirects() {
    return [
      {
        source: '/legal/cancellation-and-refunds',
        destination: '/legal/terms#cancellation-termination-and-refunds',
        permanent: true
      }
    ];
  }
};

export default nextConfig;
