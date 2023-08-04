/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  experimental: {
    appDir: true,
    serverActions: true,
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
