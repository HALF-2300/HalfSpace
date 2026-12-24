const path = require('path')

// `npm run build:cloudflare` sets this: a fully static site in dist-cloudflare/ for Cloudflare Pages.
const isStatic = process.env.STATIC_EXPORT === '1'

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isStatic ? { output: 'export', distDir: 'dist-cloudflare' } : {}),
  // output: 'export' removed so Server Actions (e.g. Clerk) work
  eslint: {
    // This project has many legacy ESLint findings across the codebase.
    // Keep builds unblocked while content/features evolve.
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Allow TypeScript errors during build to keep deployment unblocked
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'apod.nasa.gov',
      },
      {
        protocol: 'https',
        hostname: 'www.nasa.gov',
      },
      {
        protocol: 'https',
        hostname: 'images-assets.nasa.gov',
      },
      {
        protocol: 'https',
        hostname: '**.esa.int',
      },
    ],
    // Disable optimization for external NASA images to prevent 403 errors
    unoptimized: true,
    // Add loader configuration to handle external images
    loader: 'default',
    // Allow all external domains (fallback)
    domains: [],
  },
  // HalfMap is a separate Vite app, built into public/halfmap by `npm run build:halfmap`.
  // A static host serves that folder by itself.
  ...(isStatic
    ? {}
    : {
        async rewrites() {
          return [{ source: '/halfmap', destination: '/halfmap/index.html' }]
        },
      }),
  async redirects() {
    const hops = []
    for (const prefix of ['', '/ar', '/es', '/zh']) {
      hops.push({ source: `${prefix}/dark-matter`, destination: `${prefix}/mysteries/dark-matter`, permanent: true })
      hops.push({ source: `${prefix}/dark-energy`, destination: `${prefix}/mysteries/dark-energy`, permanent: true })
      hops.push({ source: `${prefix}/cosmic-oddities`, destination: `${prefix}/mysteries`, permanent: true })
    }
    hops.push({ source: '/deep-space-phenomena', destination: '/mysteries', permanent: true })
    for (const prefix of ['/ar', '/es', '/zh']) {
      hops.push({ source: `${prefix}/deep-space-phenomena`, destination: `${prefix}/mysteries`, permanent: true })
    }
    return hops
  },
  webpack: (config) => {
    if (isStatic) {
      // Clerk ships Server Actions, which a static site can't have, and accounts aren't configured.
      config.resolve.alias['@clerk/nextjs$'] = path.join(__dirname, 'lib/clerkStub.tsx')
    }
    config.watchOptions = {
      ignored: [
        '**/node_modules/**',
        '**/.next/**',
        '**/out/**',
        '**/dist/**',
        '**/build/**',
        '**/.git/**',
      ],
    }
    return config
  },
}

module.exports = nextConfig

