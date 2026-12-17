/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Builds a plain static site into the "out" folder,
  // so it can be hosted on Netlify or GitHub Pages for free.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
