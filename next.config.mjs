/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  experimental: {
    appDir: true,
    serverActions: true,
  },
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    config.resolve.alias.canvas = false;
    config.resolve.alias.encoding = false;
    config.experiments = { ...config.experiments, topLevelAwait: true };
    return config;
  },

  images: {
    domains: [
      "public.blob.vercel-storage.com",
      "res.cloudinary.com",
      "abs.twimg.com",
      "pbs.twimg.com",
      "avatars.githubusercontent.com",
      "www.google.com",
      "flag.vercel.app",
      "illustrations.popsy.co",
      "blob.vercel-storage.com",
      "vercel-storage.com",
      "illustrations.popsy.co",

      "3ibgapjraupndwxh.public.blob.vercel-storage.com",
    ],
  },
  reactStrictMode: false,
};

export default nextConfig;
