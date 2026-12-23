import { afterEach, expect, test, vi } from 'vitest';

const publicUrl = 'https://www.policyengine.org/us/ads-dashboard';
const root = { source: '/', basePath: false, destination: publicUrl };
const dashboard = { source: '/', destination: publicUrl };
const nested = { source: '/:path*', destination: `${publicUrl}/:path*` };

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

test.each([
  { name: 'the default base path', basePath: undefined, routes: [root, dashboard, nested] },
  { name: 'an empty base path', basePath: '', routes: [root, nested] },
])('redirects direct visits with $name', async ({ basePath, routes }) => {
  vi.stubEnv('NEXT_PUBLIC_BASE_PATH', basePath);
  const { default: config } = await import('./next.config');

  expect(await config.redirects?.()).toEqual(routes.map((route) => ({
    ...route,
    has: [{
      type: 'header',
      key: 'x-forwarded-host',
      value: 'policyengine-ads-dashboard\\.vercel\\.app',
    }],
    permanent: true,
  })));
});
