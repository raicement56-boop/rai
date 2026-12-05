/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // The old WordPress address of the Products page
      { source: '/product-2', destination: '/products', permanent: true },
    ];
  },
};

export default nextConfig;
