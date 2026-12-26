/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/ai-prompts', destination: '/posts', statusCode: 301 },
      { source: '/ai-video', destination: '/posts', statusCode: 301 },
      { source: '/opengraph-image', destination: '/share-card.png', statusCode: 301 },
    ]
  },
}

export default nextConfig
