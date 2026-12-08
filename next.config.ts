import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  allowedDevOrigins: ['192.168.18.2'],
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  outputFileTracingRoot: __dirname,
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.magnific.com',
      },
      {
        protocol: 'https',
        hostname: 'img.freepik.com',
      }
    ],
  },
  async headers() {
    // Files in /public are served with max-age=0 by default. Cache images and fonts for a day and
    // let browsers revalidate in the background, so repeat visits are instant but edits still show up.
    const longCache = [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }];
    return [
      { source: '/images/:path*', headers: longCache },
      { source: '/og/:path*', headers: longCache },
      { source: '/fonts/:path*', headers: longCache },
      { source: '/:file(.*\\.(?:webp|jpg|jpeg|png|svg|avif|ico))', headers: longCache },
    ];
  },
  async redirects() {
    return [
      { source: '/products/sme-loans', destination: '/services/personal-loans', permanent: true },
      { source: '/products/:slug', destination: '/services/:slug', permanent: true },
      { source: '/blog/secure-sme-financing-nigeria', destination: '/blog/how-to-get-asset-financing-in-nigeria', permanent: true },
      { source: '/blog/ultimate-guide-asset-equipment-financing', destination: '/blog/how-to-get-asset-financing-in-nigeria', permanent: true },
      { source: '/blog/navigating-digital-lending', destination: '/blog/how-to-get-a-personal-loan-in-nigeria', permanent: true },
    ];
  },
  output: 'standalone',
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
