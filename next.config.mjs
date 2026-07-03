/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the whole site compiles to plain HTML/CSS/JS in `out/`,
  // deployable to any shared host (Truehost public_html) with no Node.js.
  output: "export",
  trailingSlash: true,
  images: {
    // No image server in a static export; images are pre-compressed instead
    // (see scripts/optimize-images.mjs).
    unoptimized: true,
  },
};

export default nextConfig;
