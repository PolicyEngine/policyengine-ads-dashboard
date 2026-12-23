import type { NextConfig } from 'next';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH !== undefined
  ? process.env.NEXT_PUBLIC_BASE_PATH
  : '/us/ads-dashboard';

const publicUrl = 'https://www.policyengine.org/us/ads-dashboard';
const directVisit = [{
  type: 'header' as const,
  key: 'x-forwarded-host',
  value: 'policyengine-ads-dashboard\\.vercel\\.app',
}];

const nextConfig: NextConfig = {
  ...(basePath ? { basePath } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  async redirects() {
    return [
      {
        source: '/',
        basePath: false,
        has: directVisit,
        destination: publicUrl,
        permanent: true,
      },
      // Next prefixes this rule with the base path when one is configured.
      ...(basePath ? [{
        source: '/',
        has: directVisit,
        destination: publicUrl,
        permanent: true,
      }] : []),
      {
        source: '/:path*',
        has: directVisit,
        destination: `${publicUrl}/:path*`,
        permanent: true,
      },
    ];
  },
  // Mantine ships CJS interop; transpile through Next's pipeline to avoid
  // ESM/CJS mismatch errors during build.
  transpilePackages: ['@mantine/core', '@mantine/hooks'],
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
