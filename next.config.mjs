/** @type {import('next').NextConfig} */
// Use an explicit flag to enable GitHub Pages-compatible build.
// Set GITHUB_PAGES=true when exporting for GitHub Pages (static hosting).
const isGitHubPages = process.env.GITHUB_PAGES === 'true';

const nextConfig = {
  ...(isGitHubPages && {
    // When deploying to GitHub Pages under /clinic-next, ensure assets load correctly
    basePath: '/clinic-next',
    assetPrefix: '/clinic-next/',
    // Static export for GitHub Pages
    output: 'export',
    // Ensure generated paths end with slash so index.html is resolved correctly
    trailingSlash: true,
    images: {
      // Disable Image Optimization so static hosting (GitHub Pages) works
      unoptimized: true,
    },
  }),
};

export default nextConfig;
