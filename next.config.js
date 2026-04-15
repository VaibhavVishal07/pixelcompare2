/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: [],
  },
  // Webpack configuration for handling node modules in API routes
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Fix for pngjs and other node modules
      config.externals = config.externals || [];
    }
    return config;
  },
}

module.exports = nextConfig
