/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  // When deploying to GitHub Pages under /clinic-next, ensure assets load correctly
  basePath: isProd ? '/clinic-next' : undefined,
  assetPrefix: isProd ? '/clinic-next/' : undefined,
  // Static export for GitHub Pages
  output: 'export',
  // Ensure generated paths end with slash so index.html is resolved correctly
  trailingSlash: true,
  images: {
    // Disable Image Optimization so static hosting (GitHub Pages) works
    unoptimized: true,
  },
};

export default nextConfig;
