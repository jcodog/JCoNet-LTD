/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: '/tos', destination: '/policies/tos', permanent: true },
      { source: '/privacy', destination: '/policies/privacy', permanent: true },
      { source: '/refund', destination: '/policies/refund', permanent: true },
    ];
  },
};

export default nextConfig;
