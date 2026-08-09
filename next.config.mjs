/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [390, 640, 768, 1024, 1280, 1440, 1920],
  },
  // three.js и r3f поставляются как ESM — транспилируем, чтобы next build не спотыкался
  transpilePackages: ['three'],
};

export default nextConfig;
