/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Enforce no trailing slashes for consistent URLs
  trailingSlash: false,

  // ESLint configuration
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: false, // Set to true to completely ignore ESLint during builds
  },

  // TypeScript configuration
  typescript: {
    // Ignore TypeScript errors during build (not recommended for production)
    ignoreBuildErrors: false,
  },

  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'itayost.com',
      },
      {
        protocol: 'https',
        hostname: 'www.itayost.com',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
  },
  
  // Performance optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production'
      ? { exclude: ['error', 'warn'] }
      : false,
  },
  
  // Optimize large package imports
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  
  // Headers for security and caching
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          }
        ]
      },
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      }
    ]
  },
  
  // Redirects
  async redirects() {
    return [
      // Legacy home page redirect
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      // Force www subdomain - redirect non-www to www
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'itayost.com',
          },
        ],
        destination: 'https://www.itayost.com/:path*',
        permanent: true,
      },
      // Blog post URL corrections
      {
        source: '/blog/mobile-first-design-2025',
        destination: '/blog/mobile-first-design-importance-2025',
        permanent: true,
      },
      // Old blog slugs found by GSC — redirect to current versions
      {
        source: '/blog/ecommerce-seo-israel',
        destination: '/blog/ecommerce-platform-comparison-israel-2025',
        permanent: true,
      },
      {
        source: '/blog/nextjs-website-guide',
        destination: '/blog/nextjs-vs-wordpress-2025',
        permanent: true,
      },
      {
        source: '/blog/web-vitals-optimization',
        destination: '/blog/website-speed-optimization-guide',
        permanent: true,
      },
      {
        source: '/blog/seo-guide-2024',
        destination: '/blog/seo-basics-small-business-israel',
        permanent: true,
      },
      // Merged 2026-12-06: same comparison, the 2025 post superseded it
      // (seo-strategy/reviews/2026-12-06-site-review.md, step 9).
      {
        source: '/blog/react-vs-wordpress-2024',
        destination: '/blog/nextjs-vs-wordpress-2025',
        permanent: true,
      },
      {
        source: encodeURI('/blog/בניית-חנות-אונליין-בישראל-מדריך-שלם'),
        destination: '/blog/building-online-store-israel-complete-guide',
        permanent: true,
      },
    ]
  },
  
  // Webpack config for bundle analyzer
  webpack: (config, { isServer }) => {
    // Bundle analyzer
    if (process.env.ANALYZE) {
      const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer')
      config.plugins.push(
        new BundleAnalyzerPlugin({
          analyzerMode: 'static',
          openAnalyzer: true,
          reportFilename: isServer 
            ? '../analyze/server.html' 
            : './analyze/client.html'
        })
      )
    }
    
    return config
  },
}

module.exports = nextConfig
