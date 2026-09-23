const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  images: {
    formats: ['image/webp']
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
