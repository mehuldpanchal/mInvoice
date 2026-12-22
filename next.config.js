// next.config.js

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve images directly. Vercel's image optimizer has a monthly quota shared by the whole account,
    // and once it runs out images fail with a 402 error. Resize photos (about 1600px wide) before adding them.
    unoptimized: true,
    domains: ['img.icons8.com'],
  },
};

module.exports = nextConfig;